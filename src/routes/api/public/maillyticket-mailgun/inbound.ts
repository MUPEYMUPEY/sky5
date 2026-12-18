import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { resolveAppAiModel } from "@/lib/ai-models.server";
import { analyzeEmailContent } from "@/maillyticket/lib/email-analysis.server";
import type { Json } from "@/integrations/supabase/types";
import { mailHeader, threadReferences, ticketNumberFromSubject } from "@/maillyticket/lib/ticket-workflow";

const signatureSchema = z.object({
  timestamp: z.string().min(1).max(50),
  token: z.string().min(1).max(500),
  signature: z.string().regex(/^[a-f0-9]{64}$/i),
});

function text(form: FormData, key: string) {
  const value = form.get(key);
  return typeof value === "string" ? value : "";
}

function addresses(...values: string[]) {
  const found = values.flatMap((value) => value.toLowerCase().match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/g) ?? []);
  return [...new Set(found)];
}

function parseSender(value: string) {
  const email = addresses(value)[0] ?? null;
  const name = value.replace(/<[^>]+>/g, "").replace(/["']/g, "").trim() || null;
  return { email, name };
}

async function hmacHex(secret: string, value: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function safeFilename(value: string) {
  return (value || "piece-jointe").replace(/[^a-zA-Z0-9._-]/g, "_").slice(-180);
}

export const Route = createFileRoute("/api/public/maillyticket-mailgun/inbound")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const signingKey = process.env["MAILGUN_WEBHOOK_SIGNING_KEY"];
        if (!signingKey) return Response.json({ error: "Mailgun non configuré" }, { status: 503 });

        const form = await request.formData();
        const signatureResult = signatureSchema.safeParse({
          timestamp: text(form, "timestamp"),
          token: text(form, "token"),
          signature: text(form, "signature"),
        });
        if (!signatureResult.success) return Response.json({ error: "Signature invalide" }, { status: 401 });

        const { timestamp, token, signature } = signatureResult.data;
        const expected = await hmacHex(signingKey, `${timestamp}${token}`);
        if (expected.length !== signature.length) return Response.json({ error: "Signature invalide" }, { status: 401 });
        let difference = 0;
        for (let index = 0; index < expected.length; index += 1) {
          difference |= expected.charCodeAt(index) ^ signature.charCodeAt(index);
        }
        if (difference !== 0) return Response.json({ error: "Signature invalide" }, { status: 401 });

        const orderedAliases = addresses(
          text(form, "recipient"),
          text(form, "Delivered-To"),
          text(form, "To"),
          text(form, "Cc"),
        );
        if (!orderedAliases.length) return Response.json({ routed: false, reason: "alias_absent" });

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data: pipelines, error: pipelineError } = await supabaseAdmin
          .from("mlt_pipelines")
          .select("*")
          .in("email_alias", orderedAliases)
          .eq("is_active", true);
        if (pipelineError) {
          console.error("Pipeline lookup failed", pipelineError);
          return Response.json({ error: "Routage indisponible" }, { status: 500 });
        }
        const pipeline = orderedAliases
          .map((alias) => pipelines?.find((candidate) => candidate.email_alias === alias))
          .find(Boolean);
        if (!pipeline) return Response.json({ routed: false, reason: "alias_inconnu" });

        const messageId = mailHeader(form, "Message-Id") || null;
        if (messageId) {
          const { data: existing } = await supabaseAdmin
            .from("mlt_ticket_messages")
            .select("ticket_id")
            .eq("user_id", pipeline.user_id)
            .eq("message_id", messageId)
            .maybeSingle();
          if (existing) return Response.json({ routed: true, ticketId: existing.ticket_id, duplicate: true });
        }

        const sender = parseSender(text(form, "sender") || text(form, "from"));
        const fromHeader = text(form, "from");
        const senderName = parseSender(fromHeader).name ?? sender.name;
        const subject = text(form, "subject").trim() || "Sans objet";
        let targetId: string | null = null;
        const references = threadReferences(form);
        if (references.length) {
          const { data: matches, error } = await supabaseAdmin.from("mlt_ticket_messages").select("ticket_id,message_id").eq("user_id", pipeline.user_id).in("message_id", references);
          if (error) return Response.json({ error: "Conversation indisponible" }, { status: 500 });
          targetId = references.map((id) => matches?.find((match) => match.message_id === id)?.ticket_id).find(Boolean) ?? null;
        }
        const referenceNumber = ticketNumberFromSubject(subject);
        let target = targetId ? await supabaseAdmin.from("mlt_tickets").select("*").eq("id", targetId).eq("user_id", pipeline.user_id).eq("pipeline_id", pipeline.id).maybeSingle() : null;
        if (!target?.data && referenceNumber && sender.email) {
          target = await supabaseAdmin.from("mlt_tickets").select("*").eq("user_id", pipeline.user_id).eq("pipeline_id", pipeline.id).eq("ticket_number", referenceNumber).eq("sender_email", sender.email).maybeSingle();
        }
        if (!target?.data && messageId) {
          target = await supabaseAdmin.from("mlt_tickets").select("*").eq("user_id", pipeline.user_id).eq("pipeline_id", pipeline.id).eq("mailgun_message_id", messageId).maybeSingle();
        }
        if (target?.error) return Response.json({ error: "Conversation indisponible" }, { status: 500 });
        const body = text(form, "body-plain") || text(form, "stripped-text") || text(form, "body-html");
        const rawMime = text(form, "body-mime") || [
          `From: ${fromHeader}`,
          `To: ${text(form, "To") || pipeline.email_alias}`,
          `Subject: ${subject}`,
          `Message-Id: ${messageId ?? ""}`,
          "",
          body,
        ].join("\r\n");

        let clientId: string | null = null;
        if (!target?.data && (sender.email || senderName)) {
          const existing = sender.email
            ? await supabaseAdmin
                .from("mlt_clients")
                .select("id")
                .eq("user_id", pipeline.user_id)
                .eq("email", sender.email)
                .maybeSingle()
            : { data: null };
          clientId = existing.data?.id ?? null;
          if (!clientId) {
            const { data: client, error } = await supabaseAdmin
              .from("mlt_clients")
              .insert({
                user_id: pipeline.user_id,
                email: sender.email,
                full_name: senderName,
                first_name: senderName?.split(" ")[0] ?? null,
                last_name: senderName?.split(" ").slice(1).join(" ") || null,
              })
              .select("id")
              .single();
            if (error) {
              console.error("Client creation failed", error);
              return Response.json({ error: "Création du client impossible" }, { status: 500 });
            }
            clientId = client.id;
          }
        }

        const rawHeaders: Record<string, string> = {};
        for (const key of ["from", "To", "Cc", "recipient", "Message-Id", "Date"]) {
          const value = text(form, key);
          if (value) rawHeaders[key] = value.slice(0, 5000);
        }

        const { data: ticket, error: ticketError } = target?.data ? { data: target.data, error: null } : await supabaseAdmin
          .from("mlt_tickets")
          .insert({
            user_id: pipeline.user_id,
            pipeline_id: pipeline.id,
            client_id: clientId,
            subject,
            sender_email: sender.email,
            recipient_email: pipeline.email_alias,
            body_text: body || null,
            body_html: text(form, "body-html") || null,
            raw_email: rawMime.slice(0, 1000000),
            raw_headers: rawHeaders,
            mailgun_message_id: messageId,
            ai_status: "pending",
          })
          .select("*")
          .single();
        if (ticketError) {
          if (ticketError.code === "23505" && messageId) {
            const { data: existing } = await supabaseAdmin.from("mlt_tickets").select("id").eq("mailgun_message_id", messageId).single();
            return Response.json({ routed: true, ticketId: existing?.id, duplicate: true });
          }
          console.error("Ticket creation failed", ticketError);
          return Response.json({ error: "Création du ticket impossible" }, { status: 500 });
        }

        if (!target?.data) {
          // Le propriétaire provient du pipeline après vérification de la signature Mailgun.
          const { notifyLabEvent } = await import("@/lib/lab-bus.server");
          await notifyLabEvent({ supabase: supabaseAdmin, userId: pipeline.user_id }, { eventType: "ticket:opened", sourceApp: "maillyticket", payload: { id: ticket.id, title: ticket.subject.slice(0, 300) } });
        }

        const { data: message, error: messageError } = await supabaseAdmin.from("mlt_ticket_messages").insert({
          user_id: pipeline.user_id, ticket_id: ticket.id, direction: "inbound", sender_email: sender.email,
          recipient_email: pipeline.email_alias, subject, body_text: body, raw_email: rawMime.slice(0, 1000000), message_id: messageId,
        }).select("id").single();
        if (messageError) {
          if (messageError.code === "23505") return Response.json({ routed: true, ticketId: ticket.id, duplicate: true });
          return Response.json({ error: "Enregistrement du message impossible" }, { status: 500 });
        }

        const files: { name: string; type: string; content: Blob }[] = [
          { name: "email-original.eml", type: "message/rfc822", content: new Blob([rawMime], { type: "message/rfc822" }) },
        ];
        for (const [key, value] of form.entries()) {
          if (key.startsWith("attachment-") && value instanceof File && value.size <= 25 * 1024 * 1024) {
            files.push({ name: safeFilename(value.name), type: value.type || "application/octet-stream", content: value });
          }
        }
        for (const [index, file] of files.entries()) {
          const path = `${pipeline.user_id}/${ticket.id}/${crypto.randomUUID()}-${safeFilename(file.name)}`;
          const { error: uploadError } = await supabaseAdmin.storage.from("mlt-ticket-emails").upload(path, file.content, {
            contentType: file.type,
            upsert: false,
          });
          if (uploadError) {
            console.error("Email attachment upload failed", uploadError);
            continue;
          }
          await supabaseAdmin.from("mlt_ticket_attachments").insert({
            user_id: pipeline.user_id,
            ticket_id: ticket.id,
            message_id: message.id,
            filename: index === 0 ? "email-original.eml" : file.name,
            content_type: file.type,
            size_bytes: file.content.size,
            storage_path: path,
          });
        }

        if (target?.data) return Response.json({ routed: true, ticketId: ticket.id, reply: true });

        try {
          const detected = await analyzeEmailContent({ from: fromHeader, subject, body, model: await resolveAppAiModel(supabaseAdmin, pipeline.user_id, "maillyticket") });
          await supabaseAdmin
            .from("mlt_tickets")
            .update({
              ai_detected: detected as unknown as NonNullable<Json>,
              ai_summary: detected.summary ?? null,
              priority: detected.priority ?? "normal",
              ai_status: "completed",
            })
            .eq("id", ticket.id);
          if (clientId) {
            await supabaseAdmin
              .from("mlt_clients")
              .update({
                first_name: detected.first_name ?? senderName?.split(" ")[0] ?? null,
                last_name: detected.last_name ?? (senderName?.split(" ").slice(1).join(" ") || null),
                full_name: detected.full_name ?? senderName,
                phone: detected.phone ?? null,
                company: detected.company ?? null,
                address: detected.address ?? null,
              })
              .eq("id", clientId);
          }
        } catch (cause) {
          console.error("AI email analysis failed; ticket preserved", cause);
          await supabaseAdmin.from("mlt_tickets").update({ ai_status: "failed" }).eq("id", ticket.id);
        }

        return Response.json({ routed: true, ticketId: ticket.id });
      },
    },
  },
});

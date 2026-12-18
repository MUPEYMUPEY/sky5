import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, Json, Tables, TablesUpdate } from "@/integrations/supabase/types";
import { analyzeEmailContent } from "./email-analysis.server";
import { mailgunMessagesUrl } from "./mailgun";
import { getUserMailgunConfig } from "@/lib/mailgun.server";
import { resolveAppAiModel } from "@/lib/ai-models.server";
import { configuredColumns, pipelineQualification, renderEmailTemplate } from "./ticket-workflow";
import { STATUS_LABELS, TICKET_STATUSES, ticketReference, type TicketStatus } from "./ticket-types";

type Client = SupabaseClient<Database>;
type Ticket = Tables<"mlt_tickets">;

function checked(result: { error: unknown }, message: string) {
  if (result.error) throw new Error(message);
}
export async function eventId(key: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
  const hex = [...new Uint8Array(digest)].map((value) => value.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-5${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}
async function claim(db: Client, ticket: Ticket, key: string, kind: string) {
  const result = await db.from("mlt_ticket_activities").insert({ id: await eventId(`${ticket.id}:${key}`),
    user_id: ticket.user_id, ticket_id: ticket.id, kind, details: { eventKey: key } });
  if (result.error?.code === "23505") return false;
  checked(result, "Impossible de réserver l’automatisation");
  return true;
}
async function activity(db: Client, ticket: Ticket, kind: string, details: NonNullable<Json>) {
  checked(await db.from("mlt_ticket_activities").insert({ user_id: ticket.user_id, ticket_id: ticket.id, kind, details }), "Historique indisponible");
}

/** Reserve once before Mailgun: an ambiguous failure must never automatically resend. */
export async function sendTicketEmail(db: Client, ticketId: string, userId: string, input: { subject?: string; body: string; eventKey: string; automatic?: boolean }) {
  const mailgun = await getUserMailgunConfig(db, userId);
  if (!mailgun) throw new Error("Connectez Mailgun dans les paramètres du Laboratoire pour envoyer des e-mails");
  const { apiKey, domain } = mailgun;
  const result = await db.from("mlt_tickets").select("*").eq("id", ticketId).eq("user_id", userId).single();
  checked(result, "Ticket introuvable");
  const ticket = result.data;
  if (!ticket || ticket.archived_at) throw new Error("Restaurez ce ticket avant d’envoyer un e-mail");
  const pipelineResult = await db.from("mlt_pipelines").select("*").eq("id", ticket.pipeline_id).eq("user_id", userId).single();
  checked(pipelineResult, "Pipeline introuvable");
  const pipeline = pipelineResult.data;
  const clientResult = ticket.client_id ? await db.from("mlt_clients").select("email").eq("id", ticket.client_id).eq("user_id", userId).maybeSingle() : null;
  if (clientResult) checked(clientResult, "Client introuvable");
  const recipient = ticket.sender_email || clientResult?.data?.email;
  if (!pipeline || !recipient || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) throw new Error("Aucune adresse client valide pour envoyer l’e-mail");
  if (input.automatic && recipient.toLowerCase() === pipeline.email_alias.toLowerCase()) throw new Error("Boucle d’e-mails empêchée");
  const latest = await db.from("mlt_ticket_messages").select("message_id").eq("ticket_id", ticketId).eq("user_id", userId).not("message_id", "is", null).order("created_at", { ascending: false }).limit(1).maybeSingle();
  checked(latest, "Conversation indisponible");
  const parentId = latest.data?.message_id ?? ticket.mailgun_message_id;
  const messageId = `<${await eventId(`${ticket.id}:${input.eventKey}`)}@${domain}>`;
  const title = (input.subject || `Re: ${ticket.subject}`).replace(/\[?#US-\d+\]?/gi, "").replace(/[\r\n]/g, " ").trim();
  const subject = `[${ticketReference(ticket)}] ${title}`;
  if (!await claim(db, ticket, `email:${input.eventKey}`, "email_dispatch_started")) return { success: true, duplicate: true };
  try {
    const response = await fetch(mailgunMessagesUrl(mailgun.apiBase, domain), {
      method: "POST", headers: { Authorization: `Basic ${btoa(`api:${apiKey}`)}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ from: pipeline.email_alias, to: recipient, subject, text: input.body,
        "h:Message-Id": messageId, "h:Reply-To": pipeline.email_alias,
        ...(input.automatic ? { "h:Auto-Submitted": "auto-generated", "h:X-Auto-Response-Suppress": "All" } : {}),
        ...(parentId ? { "h:In-Reply-To": parentId, "h:References": parentId } : {}),
      }),
    });
    if (!response.ok) {
      console.error("Mailgun send failed", response.status, await response.text());
      throw new Error(`Mailgun a refusé l’envoi (${response.status})`);
    }
    const accepted: unknown = await response.json();
    const acceptedId = accepted && typeof accepted === "object" && "id" in accepted && typeof accepted.id === "string" ? accepted.id : messageId;
    const saved = await db.from("mlt_ticket_messages").insert({ user_id: userId, ticket_id: ticketId, direction: "outbound", sender_email: pipeline.email_alias,
      recipient_email: recipient, subject, body_text: input.body, message_id: acceptedId });
    checked(saved, "E-mail accepté par Mailgun, mais historique non enregistré : ne renvoyez pas le message");
    return { success: true, duplicate: false };
  } catch (error) {
    await activity(db, ticket, "email_dispatch_failed", { eventKey: input.eventKey, message: error instanceof Error ? error.message : "Envoi incertain : vérifier Mailgun avant un nouvel envoi" });
    throw error;
  }
}

export async function moveTicket(db: Client, id: string, userId: string, status: TicketStatus, columnId: string | null) {
  const result = await db.from("mlt_tickets").select("*").eq("id", id).eq("user_id", userId).single();
  checked(result, "Ticket introuvable");
  const ticket = result.data;
  if (!ticket || ticket.archived_at) throw new Error("Restaurez le ticket avant de le déplacer");
  if (ticket.status === status && ticket.column_id === columnId) return { success: true, emailError: null };
  const pipelineResult = await db.from("mlt_pipelines").select("*").eq("id", ticket.pipeline_id).eq("user_id", userId).single();
  checked(pipelineResult, "Pipeline introuvable");
  const pipeline = pipelineResult.data;
  if (!pipeline || (columnId && !configuredColumns(pipeline.custom_columns).some((column) => column.id === columnId))) throw new Error("Colonne inconnue");
  const moved = await db.from("mlt_tickets").update({ status, column_id: columnId }).eq("id", id).eq("user_id", userId).eq("updated_at", ticket.updated_at).select("updated_at").maybeSingle();
  checked(moved, "Impossible de changer le statut");
  if (!moved.data) throw new Error("Le ticket a été modifié entre-temps ; actualisez puis réessayez");
  if (status === "resolved") void import('@/skyflow/lib/events.server').then(m => m.emitAppEvent(db, userId, 'maillyticket:ticket_resolved', id)).catch(() => null);
  const column = configuredColumns(pipeline.custom_columns).find((item) => item.id === (columnId ?? status));
  let emailError: string | null = null;
  if (column?.autoEmailEnabled && column.emailBody?.trim()) {
    try {
      const client = ticket.client_id ? await db.from("mlt_clients").select("full_name").eq("id", ticket.client_id).eq("user_id", userId).maybeSingle() : null;
      if (client) checked(client, "Client indisponible");
      const variables = { client_name: client?.data?.full_name || "Bonjour", ticket_number: ticketReference(ticket), ticket_subject: ticket.subject, column_name: column.name };
      await sendTicketEmail(db, id, userId, { subject: renderEmailTemplate(column.emailSubject || ticket.subject, variables), body: renderEmailTemplate(column.emailBody, variables),
        eventKey: `transition:${moved.data.updated_at}:${column.id}`, automatic: true });
    } catch (error) { emailError = error instanceof Error ? error.message : "E-mail automatique non envoyé"; }
  }
  return { success: true, emailError };
}

/** One analysis per inbound event; only a real client reply can trigger another reminder. */
export async function qualifyTicket(db: Client, id: string, userId: string, eventKey: string, allowEmail = false) {
  const ticketResult = await db.from("mlt_tickets").select("*").eq("id", id).eq("user_id", userId).single();
  checked(ticketResult, "Ticket introuvable");
  const ticket = ticketResult.data;
  if (!ticket || ticket.archived_at || ticket.status === "resolved") return { status: "completed" as const, detected: null };
  const pipelineResult = await db.from("mlt_pipelines").select("*").eq("id", ticket.pipeline_id).eq("user_id", userId).single();
  checked(pipelineResult, "Pipeline introuvable");
  const settings = pipelineQualification(pipelineResult.data?.custom_columns);
  if (!await claim(db, ticket, `qualification:${eventKey}`, "qualification_started")) return { status: "completed" as const, detected: null };
  try {
    const messages = await db.from("mlt_ticket_messages").select("body_text,direction,created_at").eq("ticket_id", id).eq("user_id", userId).order("created_at", { ascending: false }).limit(30);
    checked(messages, "Conversation indisponible");
    const client = ticket.client_id ? await db.from("mlt_clients").select("*").eq("id", ticket.client_id).eq("user_id", userId).maybeSingle() : null;
    if (client) checked(client, "Client indisponible");
    const body = `${ticket.body_text ?? ""}\n\n${messages.data?.slice().reverse().map((message) => `${message.direction === "inbound" ? "CLIENT" : "ÉQUIPE"}: ${message.body_text}`).join("\n\n") ?? ""}\n\nFICHE CLIENT: ${JSON.stringify(client?.data ? { full_name: client.data.full_name, phone: client.data.phone, company: client.data.company, address: client.data.address } : {})}`;
    const detected = await analyzeEmailContent({ from: ticket.sender_email ?? "", subject: ticket.subject, body, requirements: settings.enabled ? settings.requirements : "", tone: settings.tone, model: await resolveAppAiModel(db, userId, "maillyticket") });
    const missing = detected.missing_info ?? [];
    const updates: TablesUpdate<"mlt_clients"> = {};
    for (const field of ["first_name", "last_name", "full_name", "phone", "company", "address"] as const) {
      const value = detected[field];
      if (value?.trim()) updates[field] = value;
    }
    if (ticket.client_id && Object.keys(updates).length) checked(await db.from("mlt_clients").update(updates).eq("id", ticket.client_id).eq("user_id", userId), "Fiche client non enregistrée");
    const saved = await db.from("mlt_tickets").update({ ai_detected: detected as NonNullable<Json>, ai_summary: detected.summary ?? null, ai_status: "completed",
      priority: detected.priority ?? "normal", ai_missing_info: missing.length ? missing.join("\n") : null, ai_suggested_response: detected.suggested_response ?? null,
    }).eq("id", id).eq("user_id", userId).eq("updated_at", ticket.updated_at).select("*").maybeSingle();
    checked(saved, "Analyse non enregistrée");
    if (saved.data?.ai_missing_info) void import('@/skyflow/lib/events.server').then(m => m.emitAppEvent(db, userId, 'maillyticket:info_missing', id)).catch(() => null);
    if (!saved.data) { await activity(db, ticket, "automation_skipped", { message: "Ticket modifié pendant l’analyse ; aucune action automatique" }); return { status: "completed" as const, detected }; }
    if (settings.enabled && allowEmail && ticket.sender_email) {
      if (missing.length && ticket.auto_reminder_count < 3 && (!ticket.last_auto_reminder_at || Date.now() - Date.parse(ticket.last_auto_reminder_at) >= 60 * 60 * 1000)) {
        const response = await sendTicketEmail(db, id, userId, { body: `Bonjour ${client?.data?.full_name || ""},\n\nPour compléter votre demande, pourriez-vous nous transmettre les éléments suivants ?\n${missing.map((item) => `• ${item}`).join("\n")}\n\nMerci pour votre retour.`, eventKey: `reminder:${eventKey}`, automatic: true });
        if (!response.duplicate) checked(await db.from("mlt_tickets").update({ auto_reminder_count: ticket.auto_reminder_count + 1, last_auto_reminder_at: new Date().toISOString(), status: "waiting_client", column_id: null }).eq("id", id).eq("user_id", userId).eq("updated_at", saved.data.updated_at), "Relance envoyée, état non enregistré");
      } else if (!missing.length && ticket.ai_missing_info) {
        const builtin = TICKET_STATUSES.find((status) => status === settings.completeColumnId);
        const destination = configuredColumns(pipelineResult.data?.custom_columns).find((column) => column.id === settings.completeColumnId);
        if (!builtin && !destination) throw new Error("Colonne de qualification introuvable");
        // Qualification and column notification are a single confirmation, not two emails.
        const completed = await db.from("mlt_tickets").update({ status: builtin ?? "in_progress", column_id: builtin ? null : settings.completeColumnId }).eq("id", id).eq("user_id", userId).eq("updated_at", saved.data.updated_at).select("id").maybeSingle();
        checked(completed, "Avancement automatique impossible");
        if (completed.data) {
          await sendTicketEmail(db, id, userId, { body: "Bonjour,\n\nMerci pour votre retour. Nous avons reçu les informations nécessaires : votre dossier est désormais complet et son traitement se poursuit.\n\nCordialement,", eventKey: `complete:${eventKey}`, automatic: true });
          await activity(db, ticket, "qualification_completed", { message: "Dossier complet, confirmation envoyée" });
        }
      }
    }
    return { status: "completed" as const, detected };
  } catch (error) {
    console.error("Ticket qualification failed", error);
    await activity(db, ticket, "automation_failed", { message: error instanceof Error ? error.message : "Qualification indisponible" });
    return { status: "failed" as const, detected: null };
  }
}
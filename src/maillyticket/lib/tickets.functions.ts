import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Json, TablesUpdate } from "@/integrations/supabase/types";

import { TICKET_STATUSES, type WorkspaceData } from "./ticket-types";
import { canArchive, customColumnsSchema, pipelineQualification, replyPayloadSchema } from "./ticket-workflow";
import { ticketMetrics, type MetricTicket } from "./ticket-metrics";

const TICKET_LIST_COLUMNS =
  "id,ticket_number,user_id,pipeline_id,client_id,subject,status,priority,source,sender_email,recipient_email,body_text,ai_summary,ai_detected,ai_status,mailgun_message_id,received_at,created_at,updated_at,archived_at,column_id,first_response_at,resolved_at,auto_reminder_count,last_auto_reminder_at,ai_missing_info,ai_suggested_response";

function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

function emptyToNull(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export const getWorkspaceData = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<WorkspaceData> => {
    const [profile, pipelines, clients, tickets, attachments] = await Promise.all([
      context.supabase.from("mlt_profiles").select("*").eq("id", context.userId).maybeSingle(),
      context.supabase.from("mlt_pipelines").select("*").order("position").order("created_at"),
      context.supabase.from("mlt_clients").select("*").order("created_at", { ascending: false }).limit(250),
      context.supabase.from("mlt_tickets").select(TICKET_LIST_COLUMNS).order("created_at", { ascending: false }).limit(250),
      context.supabase.from("mlt_ticket_attachments").select("*").order("created_at", { ascending: false }).limit(250),
    ]);

    for (const result of [profile, pipelines, clients, tickets, attachments]) {
      if (result.error) throw new Error("Impossible de charger votre espace de travail");
    }

    return {
      userId: context.userId,
      email: typeof context.claims["email"] === "string" ? context.claims["email"] : "",
      profile: profile.data,
      pipelines: pipelines.data ?? [],
      clients: clients.data ?? [],
      tickets: tickets.data ?? [],
      attachments: attachments.data ?? [],
    };
  });

const pipelineFields = {
  name: z.string().trim().min(1, "Le nom est requis").max(100),
  department: z.string().trim().max(100).optional(),
  emailAlias: z.string().trim().email("Alias e-mail invalide").max(320),
  description: z.string().trim().max(500).optional(),
  color: z.enum(["cyan", "violet", "mint", "amber", "pink", "blue"]),
  icon: z.enum(["headphones", "credit-card", "users", "heart", "monitor", "building"]),
  customColumns: customColumnsSchema.optional(),
};

export const createPipeline = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object(pipelineFields).parse(data))
  .handler(async ({ data, context }) => {
    const qualification = pipelineQualification(data.customColumns ?? []);
    if (qualification.enabled && !qualification.requirements) throw new Error("Renseignez les informations requises pour activer la qualification IA");
    const count = await context.supabase
      .from("mlt_pipelines")
      .select("id", { count: "exact", head: true })
      .eq("user_id", context.userId);
    if (count.error) throw new Error("Impossible de créer le pipeline");

    const { data: pipeline, error } = await context.supabase
      .from("mlt_pipelines")
      .insert({
        user_id: context.userId,
        name: data.name,
        department: emptyToNull(data.department),
        email_alias: normalizeEmail(data.emailAlias),
        description: data.description?.trim() ?? "",
        color: data.color,
        icon: data.icon,
        position: count.count ?? 0,
        custom_columns: data.customColumns ?? [],
      })
      .select("*")
      .single();

    if (error) {
      if (error.code === "23505") throw new Error("Cet alias est déjà utilisé par un pipeline");
      throw new Error("Impossible de créer le pipeline");
    }
    return pipeline;
  });

export const updatePipeline = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) =>
    z
      .object({
        id: z.string().uuid(),
        name: pipelineFields.name.optional(),
        department: pipelineFields.department,
        emailAlias: pipelineFields.emailAlias.optional(),
        description: pipelineFields.description,
        color: pipelineFields.color.optional(),
        icon: pipelineFields.icon.optional(),
        isActive: z.boolean().optional(),
        customColumns: pipelineFields.customColumns,
      })
      .parse(data),
  )
  .handler(async ({ data, context }) => {
    const update: TablesUpdate<"mlt_pipelines"> = {};
    if (data.name !== undefined) update.name = data.name;
    if (data.department !== undefined) update.department = emptyToNull(data.department);
    if (data.emailAlias !== undefined) update.email_alias = normalizeEmail(data.emailAlias);
    if (data.description !== undefined) update.description = data.description;
    if (data.color !== undefined) update.color = data.color;
    if (data.icon !== undefined) update.icon = data.icon;
    if (data.isActive !== undefined) update.is_active = data.isActive;
    if (data.customColumns !== undefined) {
      const qualification = pipelineQualification(data.customColumns);
      if (qualification.enabled && !qualification.requirements) throw new Error("Renseignez les informations requises pour activer la qualification IA");
      if (!TICKET_STATUSES.some((status) => status === qualification.completeColumnId) && !data.customColumns.some((column) => column.id === qualification.completeColumnId)) throw new Error("Colonne de qualification inconnue");
      const { data: assigned, error } = await context.supabase.from("mlt_tickets").select("column_id").eq("pipeline_id", data.id).not("column_id", "is", null);
      if (error) throw new Error("Impossible de vérifier les colonnes");
      if (assigned?.some((ticket) => !data.customColumns?.some((column) => column.id === ticket.column_id))) throw new Error("Déplacez les tickets avant de supprimer leur colonne");
      update.custom_columns = data.customColumns;
    }

    const { data: pipeline, error } = await context.supabase
      .from("mlt_pipelines")
      .update(update)
      .eq("id", data.id)
      .eq("user_id", context.userId)
      .select("*")
      .single();
    if (error) {
      if (error.code === "23505") throw new Error("Cet alias est déjà utilisé par un pipeline");
      throw new Error("Impossible de modifier le pipeline");
    }
    return pipeline;
  });

export const deletePipeline = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ id: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("mlt_pipelines")
      .delete()
      .eq("id", data.id)
      .eq("user_id", context.userId);
    if (error) throw new Error("Impossible de supprimer le pipeline");
    return { success: true };
  });

export const createTicket = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) =>
    z
      .object({
        pipelineId: z.string().uuid(),
        subject: z.string().trim().max(300).optional(),
        body: z.string().trim().max(30000).optional(),
        clientEmail: z.union([z.string().trim().email(), z.literal("")]).optional(),
        clientName: z.string().trim().max(200).optional(),
        phone: z.string().trim().max(80).optional(),
      })
      .parse(data),
  )
  .handler(async ({ data, context }) => {
    const email = data.clientEmail ? normalizeEmail(data.clientEmail) : null;
    let clientId: string | null = null;

    // Email tickets are linked atomically by the owner's Supabase trigger.
    if (!email && data.clientName) {
      const fullName = emptyToNull(data.clientName);
      const result = await context.supabase.from("mlt_clients").insert({ user_id: context.userId, full_name: fullName, phone: emptyToNull(data.phone) }).select("id").single();
      if (result.error) throw new Error("Impossible de créer le client");
      clientId = result.data.id;
    }

    const { data: ticket, error } = await context.supabase
      .from("mlt_tickets")
      .insert({
        user_id: context.userId,
        pipeline_id: data.pipelineId,
        client_id: clientId,
        subject: data.subject?.trim() || "Sans objet",
        body_text: data.body?.trim() || null,
        sender_email: email,
        source: "manual",
        ai_status: "not_requested",
      })
      .select(TICKET_LIST_COLUMNS)
      .single();
    if (error) throw new Error("Impossible de créer le ticket");
    const { notifyLabEvent } = await import("@/lib/lab-bus.server");
    await notifyLabEvent(context, { eventType: "ticket:opened", sourceApp: "maillyticket", payload: { id: ticket.id, title: ticket.subject.slice(0, 300) } });
    if (ticket.client_id && (data.clientName || data.phone)) {
      const clientUpdate: TablesUpdate<"mlt_clients"> = {};
      if (data.clientName) clientUpdate.full_name = data.clientName;
      if (data.phone) clientUpdate.phone = data.phone;
      const saved = await context.supabase.from("mlt_clients").update(clientUpdate).eq("id", ticket.client_id).eq("user_id", context.userId);
      if (saved.error) throw new Error("Ticket créé, mais fiche client non mise à jour");
    }
    const { qualifyTicket } = await import("./ticket-automation.server");
    await qualifyTicket(context.supabase, ticket.id, context.userId, `created:${ticket.id}`, true);
    return ticket;
  });

export const updateTicketStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) =>
    z.object({ id: z.string().uuid(), status: z.enum(TICKET_STATUSES), columnId: z.string().uuid().nullable().optional() }).parse(data),
  )
  .handler(async ({ data, context }) => {
    const { moveTicket } = await import("./ticket-automation.server");
    return moveTicket(context.supabase, data.id, context.userId, data.status, data.columnId ?? null);
  });

export const updateProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) =>
    z
      .object({
        firstName: z.string().trim().max(100).optional(),
        lastName: z.string().trim().max(100).optional(),
        jobTitle: z.string().trim().max(100).optional(),
      })
      .parse(data),
  )
  .handler(async ({ data, context }) => {
    const { data: profile, error } = await context.supabase
      .from("mlt_profiles")
      .upsert({
        id: context.userId,
        first_name: emptyToNull(data.firstName),
        last_name: emptyToNull(data.lastName),
        job_title: emptyToNull(data.jobTitle),
      })
      .select("*")
      .single();
    if (error) throw new Error("Impossible d’enregistrer le profil");
    return profile;
  });

export const getIntegrationStatus = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => ({
    inboundConfigured: Boolean(process.env["MAILGUN_WEBHOOK_SIGNING_KEY"]),
    repliesConfigured: Boolean(await (await import("@/lib/mailgun.server")).getUserMailgunConfig(context.supabase, context.userId)),
    webhookPath: "/api/public/maillyticket-mailgun/inbound",
  }));

export const analyzeTicket = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ id: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    const { qualifyTicket } = await import("./ticket-automation.server");
    return qualifyTicket(context.supabase, data.id, context.userId, `manual:${crypto.randomUUID()}`);
  });

export const getOriginalEmail = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ id: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    const { data: ticket, error } = await context.supabase
      .from("mlt_tickets")
      .select("raw_email,body_text,subject")
      .eq("id", data.id)
      .eq("user_id", context.userId)
      .single();
    if (error) throw new Error("E-mail original introuvable");
    return ticket;
  });

export const replyToTicket = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => replyPayloadSchema.parse(data))
  .handler(async ({ data, context }) => {
    const { sendTicketEmail } = await import("./ticket-automation.server");
    return sendTicketEmail(context.supabase, data.id, context.userId, { body: data.message, ...(data.subject ? { subject: data.subject } : {}), eventKey: `manual:${data.requestId ?? crypto.randomUUID()}` });
  });

export const archiveTicket = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ id: z.string().uuid(), archived: z.boolean() }).parse(data))
  .handler(async ({ data, context }) => {
    const { data: ticket, error } = await context.supabase.from("mlt_tickets").select("status").eq("id", data.id).eq("user_id", context.userId).single();
    if (error) throw new Error("Ticket introuvable");
    if (data.archived && !canArchive(ticket.status)) throw new Error("Validez le ticket avant de l’archiver");
    const { error: saveError } = await context.supabase.from("mlt_tickets").update({ archived_at: data.archived ? new Date().toISOString() : null }).eq("id", data.id).eq("user_id", context.userId);
    if (saveError) throw new Error("Archivage impossible");
    return { success: true };
  });

export const getTicketThread = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ id: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    const { data: ticket, error } = await context.supabase.from("mlt_tickets").select("id").eq("id", data.id).eq("user_id", context.userId).single();
    if (error || !ticket) throw new Error("Ticket introuvable");
    const messages = [];
    const activities = [];
    const attachments = [];
    for (let offset = 0; ; offset += 500) {
      const result = await context.supabase.from("mlt_ticket_messages").select("id,user_id,ticket_id,direction,sender_email,recipient_email,subject,body_text,message_id,created_at").eq("ticket_id", data.id).order("created_at").order("id").range(offset, offset + 499);
      if (result.error) throw new Error("Messages indisponibles");
      messages.push(...result.data);
      if (result.data.length < 500) break;
    }
    for (let offset = 0; ; offset += 500) {
      const result = await context.supabase.from("mlt_ticket_activities").select("*").eq("ticket_id", data.id).order("created_at").order("id").range(offset, offset + 499);
      if (result.error) throw new Error("Activités indisponibles");
      activities.push(...result.data);
      if (result.data.length < 500) break;
    }
    for (let offset = 0; ; offset += 500) {
      const result = await context.supabase.from("mlt_ticket_attachments").select("*").eq("ticket_id", data.id).order("created_at").range(offset, offset + 499);
      if (result.error) throw new Error("Pièces jointes indisponibles");
      attachments.push(...result.data);
      if (result.data.length < 500) break;
    }
    return { messages, activities, attachments };
  });


export const addTicketActivity = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ id: z.string().uuid(), kind: z.enum(["note", "call", "appointment"]), text: z.string().trim().min(1).max(10000), scheduledAt: z.string().datetime().optional() }).refine((data) => data.kind !== "appointment" || Boolean(data.scheduledAt), "Une date est requise pour le rendez-vous").parse(data))
  .handler(async ({ data, context }) => {
    const ticket = await context.supabase.from("mlt_tickets").select("id").eq("id", data.id).eq("user_id", context.userId).single();
    if (ticket.error) throw new Error("Ticket introuvable");
    const result = await context.supabase.from("mlt_ticket_activities").insert({ user_id: context.userId, ticket_id: data.id, kind: data.kind, details: { text: data.text, ...(data.scheduledAt ? { scheduledAt: data.scheduledAt } : {}) } }).select("id").single();
    if (result.error || !result.data) throw new Error("Impossible d’enregistrer l’activité");
    void import('@/skyflow/lib/events.server').then(m => m.emitAppEvent(context.supabase, context.userId, 'maillyticket:activity_added', result.data.id)).catch(() => null);
    return { success: true };
  });

export const getPipelineMetrics = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const tickets: MetricTicket[] = [];
    for (let offset = 0; ; offset += 1000) {
      const result = await context.supabase.from("mlt_tickets").select("pipeline_id,status,column_id,created_at,first_response_at,resolved_at").eq("user_id", context.userId).order("id").range(offset, offset + 999);
      if (result.error) throw new Error("Indicateurs indisponibles");
      tickets.push(...result.data);
      if (result.data.length < 1000) break;
    }
    const pipelineIds = [...new Set(tickets.map((ticket) => ticket.pipeline_id))];
    return { global: ticketMetrics(tickets), pipelines: Object.fromEntries(pipelineIds.map((id) => [id, ticketMetrics(tickets.filter((ticket) => ticket.pipeline_id === id))])) };
  });

import { z } from "zod";
import { appTool, checked, contains, id, limit, owned, requestId, text } from "./new-app-tool-rules.server";
import { TICKET_STATUSES } from "@/maillyticket/lib/ticket-types";
import { canArchive } from "@/maillyticket/lib/ticket-workflow";
import { toolFingerprint } from "./tool-execution.server";
const app = "maillyticket";
const open = "/maillyticket/dashboard";
const ticketId = id("Identifiant du ticket appartenant à l’utilisateur.");
const tool: typeof appTool = (a, ...args) => appTool(a, ...args);
export const maillyticketActions = { [app]: {
  consulter_tickets: tool(app, "consulter_tickets", "Rechercher les tickets du propriétaire par sujet, pipeline, statut et priorité.", {
    query: text("Texte à rechercher dans le sujet ; absent : tous les sujets.").optional(), pipelineId: id("Pipeline ; absent : tous les pipelines.").optional(),
    status: z.enum(TICKET_STATUSES).describe("Statut ; absent : tous.").optional(), priority: z.enum(["low", "normal", "high", "urgent"]).describe("Priorité ; absent : toutes.").optional(), limit,
  }, false, async (ctx, d) => {
    if (d.pipelineId) await owned(ctx, "mlt_pipelines", d.pipelineId);
    let q = ctx.db.from("mlt_tickets").select("id,ticket_number,subject,status,priority,pipeline_id,client_id,ai_summary,created_at,archived_at").eq("user_id", ctx.userId);
    if (d.query) q = q.ilike("subject", contains(d.query)); if (d.pipelineId) q = q.eq("pipeline_id", d.pipelineId); if (d.status) q = q.eq("status", d.status); if (d.priority) q = q.eq("priority", d.priority);
    return { tickets: checked(await q.order("created_at", { ascending: false }).limit(d.limit)), open };
  }),
  creer_ticket: tool(app, "creer_ticket", "Créer un ticket manuel sans envoyer d’e-mail ni lancer d’analyse automatique.", {
    pipelineId: id("Pipeline de destination."), subject: text("Sujet du ticket.", 300), body: text("Contenu de la demande.", 30000),
    clientId: id("Client existant ; absent : aucun client explicite.").optional(), clientEmail: z.string().email().max(320).describe("Adresse client ; absent : non renseignée.").optional(),
    priority: z.enum(["low", "normal", "high", "urgent"]).optional().default("normal").describe("Priorité ; absent : normal."), requestId,
  }, true, async (ctx, d) => {
    await owned(ctx, "mlt_pipelines", d.pipelineId); if (d.clientId) await owned(ctx, "mlt_clients", d.clientId);
    const row = checked(await ctx.db.from("mlt_tickets").insert({ user_id: ctx.userId, pipeline_id: d.pipelineId, client_id: d.clientId ?? null, subject: d.subject, body_text: d.body, sender_email: d.clientEmail?.toLowerCase() ?? null, priority: d.priority, source: "manual", ai_status: "not_requested" }).select("id,ticket_number,subject,status").single());
    if (!row) throw new Error("Le ticket n’a pas été créé.");
    const { notifyLabEvent } = await import("./lab-bus.server");
    await notifyLabEvent({ supabase: ctx.db, userId: ctx.userId }, { eventType: "ticket:opened", sourceApp: "maillyticket", payload: { id: String(row.id), title: d.subject.slice(0, 300) } });
    return { ...row, open };
  }),
  repondre_ticket: tool(app, "repondre_ticket", "Envoyer une réponse réelle par Mailgun au client du ticket et conserver son historique.", {
    id: ticketId, message: text("Réponse à envoyer.", 30000), subject: text("Objet ; absent : réponse au sujet original.", 300).optional(), requestId,
  }, true, async (ctx, d) => {
    await owned(ctx, "mlt_tickets", d.id);
    const { sendTicketEmail } = await import("@/maillyticket/lib/ticket-automation.server");
    return { ...await sendTicketEmail(ctx.db, d.id, ctx.userId, { body: d.message, ...(d.subject ? { subject: d.subject } : {}), eventKey: `lab:${d.requestId ?? await toolFingerprint(d)}` }), open };
  }),
  mettre_a_jour_statut: tool(app, "mettre_a_jour_statut", "Déplacer un ticket ; applique les notifications déjà configurées pour sa colonne.", {
    id: ticketId, status: z.enum(TICKET_STATUSES).describe("Nouveau statut."), columnId: id("Colonne personnalisée ; absent : colonne standard du statut.").optional(), requestId,
  }, true, async (ctx, d) => {
    await owned(ctx, "mlt_tickets", d.id); const { moveTicket } = await import("@/maillyticket/lib/ticket-automation.server");
    return { ...await moveTicket(ctx.db, d.id, ctx.userId, d.status, d.columnId ?? null), open };
  }),
  analyser_ticket_ia: tool(app, "analyser_ticket_ia", "Qualifier un ticket avec l’IA et enregistrer la synthèse, sans envoyer de relance.", { id: ticketId, requestId }, true, async (ctx, d) => {
    await owned(ctx, "mlt_tickets", d.id); const { qualifyTicket } = await import("@/maillyticket/lib/ticket-automation.server");
    const result = await qualifyTicket(ctx.db, d.id, ctx.userId, `lab:${d.requestId ?? await toolFingerprint(d)}`, false);
    if (result.status === "failed") throw new Error("Qualification IA échouée ; vérifiez le ticket avant de recommencer.");
    return { ...result, open };
  }),
  archiver_ticket: tool(app, "archiver_ticket", "Archiver un ticket résolu ou le restaurer.", {
    id: ticketId, archived: z.boolean().optional().default(true).describe("Archiver ; absent : oui. false restaure le ticket."), requestId,
  }, true, async (ctx, d) => {
    const ticket = await owned(ctx, "mlt_tickets", d.id);
    if (d.archived && !canArchive(ticket.status)) throw new Error("Validez le ticket avant de l’archiver.");
    checked(await ctx.db.from("mlt_tickets").update({ archived_at: d.archived ? new Date().toISOString() : null }).eq("id", d.id).eq("user_id", ctx.userId).select("id").single());
    return { id: d.id, archived: d.archived, open };
  }),
} };

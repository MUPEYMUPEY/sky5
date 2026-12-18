import { z } from "zod";
import { appTool, checked, contains, id, limit, owned, requestId, text } from "./new-app-tool-rules.server";
const app = "maillyhub", open = "/maillyhub/dashboard";
const agentId = id("Identifiant de l’agent MAILLY HUB appartenant à l’utilisateur.");
export const maillyhubActions = { [app]: {
  lister_agents: appTool(app, "lister_agents", "Lister les agents MAILLY HUB, leur spécialité et leur état.", { limit, status: z.enum(["active", "paused"]).describe("État ; absent : tous.").optional() }, false, async (ctx, d) => {
    let q = ctx.db.from("mlh_agents").select("id,name,role,alias,domain,status").eq("user_id", ctx.userId);
    if (d.status) q = q.eq("status", d.status);
    return { agents: checked(await q.order("created_at", { ascending: false }).limit(d.limit)), open };
  }),
  solliciter_agent: appTool(app, "solliciter_agent", "Consulter un agent expert actif et récupérer son avis, sans envoi d’e-mail ni délégation en cascade.", { agentId, question: text("Question ou tâche à soumettre à cet expert.", 4000), requestId }, true, async (ctx, d) => {
    const row = await owned(ctx, "mlh_agents", d.agentId);
    if (row.status !== "active") throw new Error("Cet agent est en pause.");
    const { consultExpert } = await import("@/maillyhub/lib/expert-tools.server");
    return { agentId: row.id, name: row.name, answer: await consultExpert(ctx, d.agentId, d.question), open };
  }),
  creer_brouillon: appTool(app, "creer_brouillon", "Préparer un brouillon dans la boîte d’un agent MAILLY HUB ; aucun envoi automatique.", {
    agentId, to: z.string().trim().email().max(320).describe("Adresse du destinataire."), subject: text("Objet de l’e-mail.", 500), body: text("Texte du brouillon.", 50000), requestId,
  }, true, async (ctx, d) => {
    const a = await owned(ctx, "mlh_agents", d.agentId);
    const saved = checked(await ctx.db.from("mlh_emails").insert({ user_id: ctx.userId, agent_id: a.id, direction: "draft", status: "draft", is_read: true, from_address: `${a.alias}@${a.domain}`, from_name: a.name, to_address: d.to, subject: d.subject, body_plain: d.body }).select("id").single());
    checked(await ctx.db.from("mlh_activity_logs").insert({ user_id: ctx.userId, email_id: saved!.id, action: "draft_created", description: `Brouillon « ${d.subject} » enregistré pour ${a.name}`, metadata: { agent_id: a.id } }).select("id").single());
    return { id: saved!.id, status: "draft", open };
  }),
  rechercher_emails: appTool(app, "rechercher_emails", "Rechercher les e-mails MAILLY HUB par sujet et agent, dans les données de l’utilisateur uniquement.", {
    query: text("Texte à rechercher dans l’objet ; absent : tous les objets.").optional(), agentId: agentId.optional().describe("Agent ; absent : toutes les boîtes appartenant à l’utilisateur."), direction: z.enum(["inbound", "outbound", "draft"]).describe("Sens de l’échange ; absent : tous.").optional(), limit,
  }, false, async (ctx, d) => {
    if (d.agentId) await owned(ctx, "mlh_agents", d.agentId);
    let q = ctx.db.from("mlh_emails").select("id,agent_id,subject,body_plain,from_address,to_address,direction,status,created_at").eq("user_id", ctx.userId);
    if (d.agentId) q = q.eq("agent_id", d.agentId); if (d.query) q = q.ilike("subject", contains(d.query)); if (d.direction) q = q.eq("direction", d.direction);
    const rows = checked(await q.order("created_at", { ascending: false }).limit(d.limit));
    return { emails: rows!.map((r: { body_plain: string }) => ({ ...r, body_plain: r.body_plain.slice(0, 1500) })), open };
  }),
  ajouter_connaissance: appTool(app, "ajouter_connaissance", "Ajouter une référence textuelle globale ou réservée à un agent MAILLY HUB.", {
    title: text("Titre de la référence."), content: text("Contenu documentaire en texte ; pour un fichier, transmettre son texte extrait.", 50000),
    category: text("Catégorie ; absent : Général.", 100).optional().default("Général"), tags: z.array(text("Mot-clé.", 50)).max(20).optional().default([]).describe("Mots-clés ; absent : aucun."),
    agentId: agentId.optional().describe("Agent concerné ; absent : référence globale de l’utilisateur."), requestId,
  }, true, async (ctx, d) => {
    if (d.agentId) await owned(ctx, "mlh_agents", d.agentId);
    const row = checked(await ctx.db.from("mlh_knowledge_documents").insert({ user_id: ctx.userId, title: d.title, content: d.content, category: d.category, tags: d.tags, agent_id: d.agentId ?? null, is_active: true }).select("id").single());
    return { id: row!.id, open: "/maillyhub/knowledge" };
  }),
} };

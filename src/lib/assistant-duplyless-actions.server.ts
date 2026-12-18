import { z } from "zod";
import { appTool, checked, contains, id, limit, owned, requestId, text } from "./new-app-tool-rules.server";
import { aiModelIds, defaultAiModel } from "@/duplyless/lib/ai-models";
const app = "duplyless", open = "/duplyless/dashboard";
const projectId = id("Identifiant du projet Duplyless appartenant à l’utilisateur.");
const model = z.enum(aiModelIds).optional().default(defaultAiModel).describe("Modèle IA ; absent : modèle par défaut.");
export const duplylessActions = { [app]: {
  analyser_site: appTool(app, "analyser_site", "Analyser le site cible d’un projet via Browserless : HTML, CSS, sections, captures et identité visuelle.", {
    projectId, viewport: z.enum(["Desktop", "Tablette", "Mobile"]).optional().default("Desktop").describe("Affichage ; absent : Desktop."),
    delay: z.number().int().min(0).max(10000).optional().default(1500).describe("Attente en ms après chargement ; absent : 1500."),
    cookies: z.boolean().optional().default(true).describe("Fermer les bandeaux cookies ; absent : oui."), bypass: z.boolean().optional().default(false).describe("Contourner les protections anti-robot ; absent : non."), requestId,
  }, true, async (ctx, d) => {
    const { analyzeSiteForOwner } = await import("@/duplyless/lib/analyze-tools.server");
    return { ...await analyzeSiteForOwner({ projectId: d.projectId, viewport: d.viewport, delay: d.delay, cookies: d.cookies, bypass: d.bypass }, { supabase: ctx.db, userId: ctx.userId }), open };
  }),
  reconstituer_site: appTool(app, "reconstituer_site", "Générer avec l’IA un code HTML/CSS propre et restructuré à partir d’un site déjà analysé.", { projectId, model, requestId }, true, async (ctx, d) => {
    const { reconstructSiteForOwner } = await import("@/duplyless/lib/reconstruct-tools.server");
    return { ...await reconstructSiteForOwner({ projectId: d.projectId, model: d.model }, { supabase: ctx.db, userId: ctx.userId }), open };
  }),
  lister_projets: appTool(app, "lister_projets", "Rechercher les projets Duplyless de l’utilisateur par nom ou URL.", {
    query: text("Texte à rechercher dans le nom ou l’URL ; absent : tous.").optional(), limit,
  }, false, async (ctx, d) => {
    let q = ctx.db.from("dpl_projects").select("id,name,target_url,status,sections_count,created_at").eq("user_id", ctx.userId);
    if (d.query) q = q.or(`name.ilike.${contains(d.query)},target_url.ilike.${contains(d.query)}`);
    return { projects: checked(await q.order("created_at", { ascending: false }).limit(d.limit)), open };
  }),
  generer_variante_section: appTool(app, "generer_variante_section", "Proposer avec l’IA une variante d’une section analysée selon une consigne, sans modifier le projet.", {
    projectId, sectionId: id("Section du projet à retravailler."), prompt: text("Consigne de modification.", 2000), model, requestId,
  }, true, async (ctx, d) => {
    await owned(ctx, "dpl_projects", d.projectId);
    const section = checked(await ctx.db.from("dpl_project_sections").select("id,name,raw_html,raw_css").eq("id", d.sectionId).eq("project_id", d.projectId).single(), "Section introuvable.") as { id: string; name: string; raw_html: string; raw_css: string | null };
    const { generateFragment } = await import("@/duplyless/lib/studio.server");
    const html = await generateFragment(section.raw_html.slice(0, 40_000), "", section.raw_css ?? "", d.prompt, "variante", d.model);
    return { sectionId: section.id, name: section.name, html, open };
  }),
} };

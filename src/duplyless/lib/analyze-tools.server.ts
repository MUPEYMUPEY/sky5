import { dpl } from "./db";
import type { Ctx } from "@/lib/assistant-apps.server";
import type { AnalyzeResult } from "./analyze.functions";
import { extractBrand, extractMeta, fetchRenderedHtml, fetchScreenshot, fetchStylesheets, splitSections, withBase } from "./analyze.server";
export async function analyzeSiteForOwner(data: { projectId: string; viewport: "Desktop" | "Tablette" | "Mobile"; delay: number; cookies: boolean; bypass: boolean }, context: {supabase: Ctx["db"]; userId: string}): Promise<AnalyzeResult> {
    const db = dpl(context.supabase);
    const { data: project, error } = await db
      .from("dpl_projects").select("id,target_url").eq("id", data.projectId).eq("user_id", context.userId).maybeSingle();
    if (error || !project) return { ok: false, code: "save_failed", message: "Projet introuvable." };
    const url = project.target_url?.trim();
    if (!url || !/^https?:\/\//i.test(url))
      return { ok: false, code: "no_url", message: "Enregistrez d’abord une URL valide." };

    let browserless;
    try {
      const { duplylessBrowserlessConfig } = await import("./browserless.server");
      browserless = await duplylessBrowserlessConfig(context.supabase, context.userId, {
        apiKey: process.env["BROWSERLESS_API_KEY"], endpoint: process.env["BROWSERLESS_ENDPOINT"],
      });
    } catch (error) {
      return { ok: false, code: "missing_key", message: error instanceof Error ? error.message : "Configurez Browserless dans les paramètres du Laboratoire." };
    }
    const token = browserless.apiKey;

    await db.from("dpl_projects").update({ status: "analyzing", pipeline_stage: 1, analysis_progress: 10 }).eq("id", project.id).eq("user_id", context.userId);

    const fail = async (message: string, status: number | null) => {
      await db.from("dpl_projects").update({ status: "error", pipeline_stage: 0, analysis_progress: 0 }).eq("id", project.id).eq("user_id", context.userId);
      await db.from("dpl_scraping_runs").insert({ project_id: project.id, target_url: url, status: "failed", error_message: message, http_status: status });
      return { ok: false as const, code: "unreachable" as const, message };
    };

    let page;
    try {
      page = await fetchRenderedHtml({ url, ...data }, token, browserless.endpoint);
    } catch (e) {
      console.error("[analyze] browserless", e);
      return fail("Le service d’analyse est injoignable. Réessayez dans un instant.", null);
    }
    if (!page.ok || !page.html.trim()) {
      console.error("[analyze] browserless status", page.status, page.html.slice(0, 300));
      const msg = page.status === 401 || page.status === 403
        ? "La clé Browserless est refusée. Vérifiez la connexion du Laboratoire (ou le secret utilisé en repli)."
        : "Le site cible n’a pas pu être chargé. Vérifiez l’URL ou réessayez.";
      return fail(msg, page.status);
    }

    const meta = extractMeta(page.html, url);
    const css = [...meta.styles, ...(await fetchStylesheets(meta.stylesheetLinks))].join("\n\n");
    const js = meta.scripts
      .map((s) => (s.src ? `// src: ${s.src}` : s.inline))
      .filter(Boolean).join("\n\n");
    const sections = splitSections(page.html);
    const brand = extractBrand(css);
    const fullHtml = withBase(page.html, url);
    const elements = (page.html.match(/<[a-z][^>]*>/gi) ?? []).length;

    await db.from("dpl_project_sections").delete().eq("project_id", project.id);
    await db.from("dpl_project_code_files").delete().eq("project_id", project.id);
    const sIns = await db.from("dpl_project_sections").insert(
      sections.map((s, i) => ({ ...s, raw_html: withBase(s.raw_html, url), raw_css: css, project_id: project.id, section_index: i })),
    );
    const fIns = await db.from("dpl_project_code_files").insert([
      { project_id: project.id, file_name: "index.html", file_type: "html", content: fullHtml, version: 1 },
      { project_id: project.id, file_name: "styles.css", file_type: "css", content: css, version: 1 },
      { project_id: project.id, file_name: "scripts.js", file_type: "js", content: js, version: 1 },
    ]);
    if (sIns.error || fIns.error) {
      console.error("[analyze] save", sIns.error, fIns.error);
      return fail("Les résultats n’ont pas pu être enregistrés.", page.status);
    }
    // Screenshots are best-effort: a failed capture never fails the analysis.
    const shot = async (width: number, name: string) => {
      try {
        const bytes = await fetchScreenshot({ url, ...data }, token, browserless.endpoint, width);
        if (!bytes) return null;
        const path = `${context.userId}/${project.id}/${name}.jpg`;
        const up = await db.storage.from("dpl-screenshots").upload(path, bytes, { contentType: "image/jpeg", upsert: true });
        if (up.error) { console.error("[analyze] upload", up.error); return null; }
        return `${db.storage.from("dpl-screenshots").getPublicUrl(path).data.publicUrl}?v=${Date.now()}`;
      } catch (e) { console.error("[analyze] screenshot", e); return null; }
    };
    const [hd, mobile] = await Promise.all([shot(1440, "desktop"), shot(375, "mobile")]);
    await db.from("dpl_scraping_runs").insert({
      screenshot_hd_url: hd, screenshot_mobile_url: mobile,
      project_id: project.id, target_url: url, status: "completed", http_status: page.status,
      load_time_ms: page.loadTimeMs, dom_elements_count: elements,
      extracted_colors: brand.colors, detected_fonts: brand.fonts,
    } as never);
    await db.from("dpl_projects").update({
      status: "analyzed", pipeline_stage: 4, ...(hd ? { thumbnail_url: hd } : {}), analysis_progress: 100,
      sections_count: sections.length, elements_count: elements, pages_count: 1,
      brand_identity: { title: meta.title, favicon: meta.favicon, colors: brand.colors, fonts: brand.fonts },
    }).eq("id", project.id).eq("user_id", context.userId);
    return { ok: true, sections: sections.length, status: page.status };
}

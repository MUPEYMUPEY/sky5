import { dispatchSchema, dispatchDestinations, type DispatchInput } from "./lab-entities";
import { labChecked, ownedEntity, type LabContext } from "./lab-db.server";
import { linkEntities } from "./lab-links.server";
import { executeToolOnce } from "./tool-execution.server";
import { stableLabId, notifyLabEvent } from "./lab-bus.server";
const MAX_BYTES = 10 * 1024 * 1024;
function textOf(row: Record<string, unknown>, title: string) {
  return [title, ...["body_text", "description", "brief", "content", "data_text"].map(k => typeof row[k] === "string" ? String(row[k]).replace(/<[^>]*>/g, " ") : "")].filter(Boolean).join("\n\n").slice(0, 30000);
}
async function checkStorage(ctx: LabContext, bucket: string, path: string) {
  if (!path.startsWith(`${ctx.userId}/`) || path.includes("..")) throw new Error("Fichier inaccessible.");
  const slash = path.lastIndexOf("/");
  const filename = path.slice(slash + 1);
  const listed = labChecked(await ctx.supabase.storage.from(bucket).list(path.slice(0, slash), { search: filename, limit: 10 }));
  const file = listed.find(f => f.name === filename);
  if (!file || !file.metadata || Number(file.metadata.size) > MAX_BYTES || !Number.isFinite(Number(file.metadata.size))) throw new Error("Fichier indisponible ou supérieur à 10 Mo.");
}
async function sourceFile(ctx: LabContext, app: string, row: Record<string, unknown>, title: string) {
  if (app === "skydoc" || app === "skytab") {
    const content = String(row[app === "skydoc" ? "content" : "data_text"] ?? "");
    if (content.length > MAX_BYTES) throw new Error("Document supérieur à 10 Mo.");
    const mime = app === "skydoc" ? "text/html" : "text/plain";
    return { blob: new Blob([content], { type: mime }), name: `${title}.${app === "skydoc" ? "html" : "txt"}`, mime };
  }
  const bucket = app === "skysygn" ? "skysygn-documents" : app === "facturodoo" ? "facturodoo-invoices" : "skycloud-files";
  const path = String(row.storage_path ?? "");
  if (row.encrypted) throw new Error("Déchiffrez ce fichier dans SkyCloud avant de le transmettre.");
  await checkStorage(ctx, bucket, path);
  if (app === "skysygn" && row.status === "signed") {
    const { buildSignedPdf } = await import("@/skysygn/lib/signed-pdf.server");
    const pdf = await buildSignedPdf(String(row.id));
    return { blob: new Blob([Uint8Array.from(pdf.bytes)], { type: "application/pdf" }), name: pdf.title, mime: "application/pdf" };
  }
  if (!["skysygn", "facturodoo", "skycloud"].includes(app)) throw new Error("Ce document ne propose pas encore d’export fichier.");
  const blob = labChecked(await ctx.supabase.storage.from(bucket).download(path), "Fichier indisponible.");
  return { blob, name: String(row.file_name ?? row.name ?? `${title}.pdf`), mime: blob.type || "application/octet-stream" };
}
export async function dispatchLabEntity(ctx: LabContext, raw: DispatchInput) {
  const d = dispatchSchema.parse(raw);
  if (!dispatchDestinations(d.source.app).includes(d.destination)) throw new Error("Transfert non pris en charge.");
  const source = await ownedEntity(ctx, d.source);
  if (["bizcontacts", "facturodoo"].includes(d.destination)) {
    if (!d.targetId) throw new Error("Choisissez un élément de destination.");
    if (d.source.app === "skysygn" && source.row.status !== "signed") throw new Error("Attendez la signature complète du document.");
    const target = await ownedEntity(ctx, { app: d.destination, id: d.targetId });
    await linkEntities(ctx, { sourceApp: d.source.app, sourceId: d.source.id, targetApp: d.destination, targetId: d.targetId, relationType: "associated" });
    return { entity: target.entity };
  }
  if (d.destination === "maillyticket") {
    if (!d.pipelineId) throw new Error("Choisissez un pipeline MaillyTicket.");
    labChecked(await ctx.supabase.from("mlt_pipelines").select("id").eq("id", d.pipelineId).eq("user_id", ctx.userId).single(), "Pipeline inaccessible.");
  }
  // Durable existing Lab journal: concurrent or uncertain writes never auto-retry.
  return executeToolOnce(ctx.userId, "lab__send_to", d, async () => {
    const id = await stableLabId({ owner: ctx.userId, dispatch: d });
    const existing = await ctx.supabase.from(d.destination === "skytask" ? "skytask_tasks" : d.destination === "maillyticket" ? "mlt_tickets" : d.destination === "skycloud" ? "skycloud_files" : "dpl_projects").select("id").eq("user_id", ctx.userId).eq("id", id).maybeSingle();
    if (existing.error) throw new Error("Destination indisponible.");
    if (!existing.data) {
      if (d.destination === "skytask") {
        labChecked(await ctx.supabase.from("skytask_tasks").insert({ id, user_id: ctx.userId, title: source.entity.title.slice(0, 200), description: textOf(source.row, source.entity.title), priority: "medium" }).select("id"));
      } else if (d.destination === "maillyticket") {
        labChecked(await ctx.supabase.from("mlt_tickets").insert({ id, user_id: ctx.userId, pipeline_id: d.pipelineId, subject: source.entity.title.slice(0, 300), body_text: textOf(source.row, source.entity.title), source: "manual", ai_status: "not_requested" }).select("id"));
      } else if (d.destination === "duplyless") {
        // Opening a document in Duplyless is an association to an existing project, not a fake URL/project.
        if (!d.targetId) throw new Error("Choisissez un projet Duplyless existant.");
        const target = await ownedEntity(ctx, { app: "duplyless", id: d.targetId });
        await linkEntities(ctx, { sourceApp: d.source.app, sourceId: d.source.id, targetApp: "duplyless", targetId: d.targetId, relationType: "reference" });
        return { entity: target.entity };
      } else {
        const file = await sourceFile(ctx, d.source.app, source.row, source.entity.title);
        if (file.blob.size > MAX_BYTES) throw new Error("Fichier supérieur à 10 Mo.");
        const path = `${ctx.userId}/lab/${id}/${file.name.replace(/[^\w.-]/g, "_").slice(0, 160)}`;
        const upload = await ctx.supabase.storage.from("skycloud-files").upload(path, file.blob, { contentType: file.mime });
        if (upload.error) throw new Error("Archivage impossible.");
        const saved = await ctx.supabase.from("skycloud_files").insert({ id, user_id: ctx.userId, name: file.name.slice(0, 200), storage_path: path, mime_type: file.mime, size: file.blob.size, encrypted: false, source: { app: d.source.app, id: d.source.id } }).select("id");
        if (saved.error) { await ctx.supabase.storage.from("skycloud-files").remove([path]); throw new Error("Archivage non enregistré."); }
      }
    }
    await linkEntities(ctx, { sourceApp: d.source.app, sourceId: d.source.id, targetApp: d.destination, targetId: id, relationType: "sent_to" });
    const target = await ownedEntity(ctx, { app: d.destination, id });
    if (d.destination === "maillyticket") await notifyLabEvent(ctx, { eventType: "ticket:opened", sourceApp: "maillyticket", payload: { id, title: target.entity.title } });
    return { entity: target.entity };
  });
}
export async function getDispatchPipelines(ctx: LabContext) {
  return labChecked(await ctx.supabase.from("mlt_pipelines").select("id,name").eq("user_id", ctx.userId).order("name").limit(100)) as { id: string; name: string }[];
}

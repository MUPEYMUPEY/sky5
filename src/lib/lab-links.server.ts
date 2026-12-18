import { linkSchema, type EntityRef } from "./lab-entities";
import { labChecked, ownedEntity, type LabContext } from "./lab-db.server";
import type { z } from "zod";
export async function linkEntities(ctx: LabContext, input: z.infer<typeof linkSchema>) {
  const d = linkSchema.parse(input);
  await ownedEntity(ctx, { app: d.sourceApp, id: d.sourceId });
  await ownedEntity(ctx, { app: d.targetApp, id: d.targetId });
  return labChecked(await ctx.supabase.from("lab_entity_links").upsert({ owner_id: ctx.userId, source_app: d.sourceApp, source_id: d.sourceId, target_app: d.targetApp, target_id: d.targetId, relation_type: d.relationType }, { onConflict: "owner_id,source_app,source_id,target_app,target_id,relation_type" }).select("id").single()) as { id: string };
}
export async function unlinkEntities(ctx: LabContext, linkId: string) {
  labChecked(await ctx.supabase.from("lab_entity_links").delete().eq("owner_id", ctx.userId).eq("id", linkId).select("id"));
  return { ok: true };
}
export async function getLinkedEntities(ctx: LabContext, ref: EntityRef) {
  await ownedEntity(ctx, ref);
  const rows = labChecked(await ctx.supabase.from("lab_entity_links").select("id,source_app,source_id,target_app,target_id,relation_type").eq("owner_id", ctx.userId).or(`and(source_app.eq.${ref.app},source_id.eq.${ref.id}),and(target_app.eq.${ref.app},target_id.eq.${ref.id})`).order("created_at", { ascending: false }).limit(50)) as { id: string; source_app: string; source_id: string; target_app: string; target_id: string; relation_type: string }[];
  const linked = [];
  // Resolve in batches of five, staying below the worker outbound concurrency limit.
  for (let i = 0; i < rows.length; i += 5) {
    linked.push(...await Promise.all(rows.slice(i, i + 5).map(async row => {
      const target = row.source_app === ref.app && row.source_id === ref.id ? { app: row.target_app, id: row.target_id } : { app: row.source_app, id: row.source_id };
      try { return { linkId: row.id, relationType: row.relation_type, entity: (await ownedEntity(ctx, target)).entity }; }
      catch { return { linkId: row.id, relationType: row.relation_type, entity: null }; }
    })));
  }
  return linked;
}

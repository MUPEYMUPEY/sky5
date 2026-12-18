import { labChecked, ownedEntity, type LabContext } from "./lab-db.server";
import type { EntityRef } from "./lab-entities";
export type LabTag = { id: string; name: string; color: string };
export async function listLabTags(ctx: LabContext, ref: EntityRef) {
  await ownedEntity(ctx, ref);
  const tags = labChecked(await ctx.supabase.from("lab_tags").select("id,name,color").eq("owner_id", ctx.userId).order("name").limit(200)) as LabTag[];
  const items = labChecked(await ctx.supabase.from("lab_tagged_items").select("tag_id").eq("owner_id", ctx.userId).eq("app", ref.app).eq("item_id", ref.id).limit(200)) as { tag_id: string }[];
  return { tags, selected: items.map(i => i.tag_id) };
}
export async function createLabTag(ctx: LabContext, input: { name: string; color: string }) {
  return labChecked(await ctx.supabase.from("lab_tags").upsert({ owner_id: ctx.userId, ...input }, { onConflict: "owner_id,name", ignoreDuplicates: true }).select("id,name,color").maybeSingle().then(async r => r.data ? r : ctx.supabase.from("lab_tags").select("id,name,color").eq("owner_id", ctx.userId).eq("name", input.name).single())) as LabTag;
}
export async function setLabTag(ctx: LabContext, input: { ref: EntityRef; tagId: string; attached: boolean }) {
  await ownedEntity(ctx, input.ref);
  // Also check tag ownership: owner_id alone on tagged_items does not protect the referenced tag.
  labChecked(await ctx.supabase.from("lab_tags").select("id").eq("id", input.tagId).eq("owner_id", ctx.userId).single(), "Tag introuvable.");
  const row = { owner_id: ctx.userId, tag_id: input.tagId, app: input.ref.app, item_id: input.ref.id };
  if (input.attached) labChecked(await ctx.supabase.from("lab_tagged_items").upsert(row, { onConflict: "owner_id,tag_id,app,item_id", ignoreDuplicates: true }).select("id"));
  else labChecked(await ctx.supabase.from("lab_tagged_items").delete().match(row).select("id"));
  return { ok: true };
}

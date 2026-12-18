import type { SupabaseClient } from "@supabase/supabase-js";
import { labTarget, entityDto, type EntityRef } from "./lab-entities";
export type LabContext = { supabase: SupabaseClient; userId: string };
export function labChecked<T>(result: { data: T; error: unknown }, message = "Opération du Lab impossible."): NonNullable<T> {
  if (result.error || result.data == null) throw new Error(message);
  return result.data;
}
export async function ownedEntity(ctx: LabContext, ref: EntityRef) {
  const t = labTarget(ref.app);
  const row = labChecked(await ctx.supabase.from(t.table).select("*").eq(t.owner, ctx.userId).eq("id", ref.id).maybeSingle(), "Élément introuvable ou inaccessible.") as Record<string, unknown>;
  if (t.app === "skycloud" && row.deleted_at) throw new Error("Fichier supprimé.");
  return { target: t, row, entity: entityDto(t, row) };
}

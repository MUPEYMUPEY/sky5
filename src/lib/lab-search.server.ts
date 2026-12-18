import { entityDto, labTargets, labTarget, searchPattern } from "./lab-entities";
import type { LabContext } from "./lab-db.server";
export async function searchLabGlobal(ctx: LabContext, input: { query: string; app?: string }) {
  const query = input.query.trim();
  if (query.length < 2) return { items: [], unavailable: [] as string[] };
  const targets = input.app ? [labTarget(input.app)] : labTargets.filter(t => ["bizcontacts", "skysygn", "maillyticket", "duplyless", "smartteams"].includes(t.app));
  const results = await Promise.all(targets.map(async t => {
    const fields = t.app === "bizcontacts" ? ["first_name", "last_name", "email"] : t.app === "maillyticket" ? ["subject", "ticket_number"] : [t.title];
    let q = ctx.supabase.from(t.table).select(["id", ...t.fields].join(",")).eq(t.owner, ctx.userId).or(fields.map(f => `${f}.ilike.${searchPattern(query)}`).join(",")).limit(8);
    if (t.app === "skycloud") q = q.is("deleted_at", null);
    const { data, error } = await q;
    return error ? { items: [], unavailable: [t.name] } : { items: (data ?? []).map(row => entityDto(t, row as unknown as Record<string, unknown>)), unavailable: [] };
  }));
  return { items: results.flatMap(r => r.items), unavailable: results.flatMap(r => r.unavailable) };
}

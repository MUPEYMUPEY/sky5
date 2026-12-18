import { z } from "zod";
import { labChecked, ownedEntity, type LabContext } from "./lab-db.server";
import { toolFingerprint } from "./tool-execution.server";
export const consumerSchema = z.string().regex(/^[a-zA-Z0-9:_-]{1,80}$/);
const eventSchema = z.object({ eventType: z.string().regex(/^[a-zA-Z0-9:_-]{1,80}$/), sourceApp: z.string().min(1).max(80), payload: z.object({ id: z.string().uuid(), title: z.string().max(300).optional() }).strict() }).strict();
export type LabEvent = { id: string; event_type: string; source_app: string; payload: { id: string; title?: string }; processed_by: string[] };
export async function stableLabId(input: unknown) {
  const hash = await toolFingerprint(input);
  return `${hash.slice(0,8)}-${hash.slice(8,12)}-5${hash.slice(13,16)}-a${hash.slice(17,20)}-${hash.slice(20,32)}`;
}
export async function getUnprocessedLabEvents(ctx: LabContext, consumerName: string) {
  const name = consumerSchema.parse(consumerName);
  return labChecked(await ctx.supabase.from("lab_events").select("id,event_type,source_app,payload,processed_by").eq("owner_id", ctx.userId).not("processed_by", "cs", `{${name}}`).order("created_at").limit(20)) as LabEvent[];
}
export function addConsumer(current: string[], consumer: string) {
  return [...new Set([...current, consumerSchema.parse(consumer)])];
}
export async function markLabEventProcessed(ctx: LabContext, eventId: string, consumerName: string) {
  const consumer = consumerSchema.parse(consumerName);
  for (let attempt = 0; attempt < 3; attempt++) {
    const row = labChecked(await ctx.supabase.from("lab_events").select("processed_by").eq("owner_id", ctx.userId).eq("id", eventId).single()) as { processed_by: string[] };
    if (row.processed_by.includes(consumer)) return { ok: true };
    const expected = `{${row.processed_by.map(n => JSON.stringify(n)).join(",")}}`;
    const updated = labChecked(await ctx.supabase.from("lab_events").update({ processed_by: addConsumer(row.processed_by, consumer) }).eq("owner_id", ctx.userId).eq("id", eventId).eq("processed_by", expected).select("id")) as { id: string }[];
    if (updated.length) return { ok: true };
  }
  throw new Error("Événement modifié simultanément, réessayez.");
}
export async function consumeSmartTeamsEvents(ctx: LabContext) {
  const consumer = "smartteams:notifications";
  const events = await getUnprocessedLabEvents(ctx, consumer);
  let processed = 0;
  for (const event of events) {
    if (!["sygn:signed", "ticket:opened"].includes(event.event_type)) continue;
    const source = await ownedEntity(ctx, { app: event.source_app, id: event.payload.id });
    labChecked(await ctx.supabase.from("st_notifications").upsert({ id: await stableLabId({ event: event.id, consumer }), user_id: ctx.userId, title: event.event_type === "sygn:signed" ? "Document entièrement signé" : "Nouveau ticket", message: source.entity.title, action_url: source.entity.url, metadata: { lab_event_id: event.id, source_app: event.source_app } }, { onConflict: "id", ignoreDuplicates: true }).select("id"));
    await markLabEventProcessed(ctx, event.id, consumer);
    processed++;
  }
  return { processed };
}
/** Internal only: context must come from verified auth or a verified webhook/signature resource. */
export async function emitLabEvent(ctx: LabContext, input: z.infer<typeof eventSchema>) {
  const d = eventSchema.parse(input);
  const source = await ownedEntity(ctx, { app: d.sourceApp, id: d.payload.id });
  if (d.eventType === "sygn:signed" && (d.sourceApp !== "skysygn" || source.row.status !== "signed")) throw new Error("Le document doit être entièrement signé.");
  if (d.eventType === "ticket:opened" && d.sourceApp !== "maillyticket") throw new Error("Source de ticket invalide.");
  const id = await stableLabId({ owner: ctx.userId, eventType: d.eventType, sourceApp: d.sourceApp, entity: d.payload.id });
  labChecked(await ctx.supabase.from("lab_events").upsert({ id, owner_id: ctx.userId, event_type: d.eventType, source_app: d.sourceApp, payload: d.payload }, { onConflict: "id", ignoreDuplicates: true }).select("id"));
  try {
    const { dispatchSkyflowEvent } = await import('@/skyflow/lib/events.server');
    await dispatchSkyflowEvent(ctx.supabase, ctx.userId, d.eventType, d.payload.id, d.payload);
  } catch (error) { console.error('Lab : exécution SKY FLOW indisponible', error); }
  // Bounded, event-driven, no model call or autonomous action.
  try { await consumeSmartTeamsEvents(ctx); }
  catch (error) { console.error("Lab: événement conservé, notification à reprendre", error); }
  return { id };
}
export async function notifyLabEvent(ctx: LabContext, input: z.infer<typeof eventSchema>) {
  try { await emitLabEvent(ctx, input); }
  catch (error) { console.error("Lab: événement non enregistré", error); }
}

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { setResponseHeader } from "@tanstack/react-start/server";
import { refSchema, linkSchema, searchSchema, dispatchSchema } from "./lab-entities";
const uuid = z.object({ id: z.string().uuid() }).strict();
function privateResponse() { setResponseHeader("Cache-Control", "private, no-store"); }
export const searchLabGlobal = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator(v => searchSchema.parse(v)).handler(async ({ data, context }) => {
  privateResponse(); const { searchLabGlobal } = await import("./lab-search.server"); return searchLabGlobal(context, data);
});
export const getLabEntity = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator(v => refSchema.parse(v)).handler(async ({ data, context }) => {
  privateResponse(); const { ownedEntity } = await import("./lab-db.server"); return (await ownedEntity(context, data)).entity;
});
export const linkEntities = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator(v => linkSchema.parse(v)).handler(async ({ data, context }) => {
  privateResponse(); const { linkEntities } = await import("./lab-links.server"); return linkEntities(context, data);
});
export const unlinkEntities = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator(v => uuid.parse(v)).handler(async ({ data, context }) => {
  privateResponse(); const { unlinkEntities } = await import("./lab-links.server"); return unlinkEntities(context, data.id);
});
export const getLinkedEntities = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator(v => refSchema.parse(v)).handler(async ({ data, context }) => {
  privateResponse(); const { getLinkedEntities } = await import("./lab-links.server"); return getLinkedEntities(context, data);
});
export const listLabTags = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator(v => refSchema.parse(v)).handler(async ({ data, context }) => {
  privateResponse(); const { listLabTags } = await import("./lab-tags.server"); return listLabTags(context, data);
});
export const createLabTag = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator(v => z.object({ name: z.string().trim().min(1).max(60), color: z.string().regex(/^#[0-9a-fA-F]{6}$/) }).strict().parse(v)).handler(async ({ data, context }) => {
  privateResponse(); const { createLabTag } = await import("./lab-tags.server"); return createLabTag(context, data);
});
export const setLabTag = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator(v => z.object({ ref: refSchema, tagId: z.string().uuid(), attached: z.boolean() }).strict().parse(v)).handler(async ({ data, context }) => {
  privateResponse(); const { setLabTag } = await import("./lab-tags.server"); return setLabTag(context, data);
});
export const dispatchLabEntity = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator(v => dispatchSchema.parse(v)).handler(async ({ data, context }) => {
  privateResponse(); const { dispatchLabEntity } = await import("./lab-dispatcher.server"); return dispatchLabEntity(context, data);
});
export const getDispatchPipelines = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  privateResponse(); const { getDispatchPipelines } = await import("./lab-dispatcher.server"); return getDispatchPipelines(context);
});
export const consumeSmartTeamsEvents = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  privateResponse(); const { consumeSmartTeamsEvents } = await import("./lab-bus.server"); return consumeSmartTeamsEvents(context);
});
// Emission stays internal: browsers cannot impersonate a signature or an event owner.

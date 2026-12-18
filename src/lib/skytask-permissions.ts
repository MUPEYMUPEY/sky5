import { z } from "zod";
export const skyScope = z.object({ organizationId: z.uuid() });
const entity = z.enum(["task", "list", "note"]);
export const skyCommand = z.discriminatedUnion("action", [
  z.object({ action: z.literal("create"), entity, organizationId: z.uuid(), title: z.string().trim().min(1).max(500), priority: z.enum(["low", "medium", "high"]).optional(), listId: z.uuid().nullable().optional(), dueAt: z.iso.datetime().nullable().optional() }),
  z.object({ action: z.literal("update"), entity: z.enum(["task", "note"]), organizationId: z.uuid(), id: z.uuid(), status: z.enum(["todo", "in_progress", "review", "done"]).optional(), title: z.string().max(500).optional(), content: z.string().max(100000).optional(), pinned: z.boolean().optional() }),
  z.object({ action: z.literal("delete"), entity, organizationId: z.uuid(), id: z.uuid() }),
]);
export type SkyCommand = z.infer<typeof skyCommand>;
export const skySettings = z.object({ display_name: z.string().max(200).nullable().optional(), accent: z.enum(["sage", "olive", "graphite", "aurora", "rose"]).optional(), daily_goal: z.number().int().min(1).max(20).optional(), notifications: z.boolean().optional(), compact: z.boolean().optional() });
export function requireSkyAccess(allowed: boolean) {
  if (!allowed) throw new Error("Accès à SkyTask refusé pour cette organisation.");
}
export function requireSkyWrite(allowed: boolean, auditReady: boolean) {
  if (!allowed) throw new Error("Cette organisation autorise uniquement la consultation de SkyTask.");
  if (!auditReady) throw new Error("Écritures suspendues : le complément SQL d’audit doit être appliqué.");
}

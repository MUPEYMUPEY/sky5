import { z } from "zod";
import { linkApps } from "@/bizcontacts/lib/link-registry";

export type LabEntity = { app: string; type: string; id: string; title: string; subtitle: string; url: string };
export type EntityRef = { app: string; id: string };
export type LabTarget = { app: string; name: string; table: string; owner: string; title: string; subtitle?: string; fields: string[]; path: string; kind: "text" | "document" | "file" | "contact" | "project" };
const core: LabTarget[] = [
  { app: "bizcontacts", name: "BizContacts", table: "biz_contacts", owner: "user_id", title: "first_name", subtitle: "email", fields: ["first_name", "last_name", "email"], path: "/bizcontacts/contacts/{id}", kind: "contact" },
  { app: "skysygn", name: "SkySygn", table: "sygn_documents", owner: "owner_id", title: "title", subtitle: "status", fields: ["title", "status"], path: "/skysygn/documents?labItem={id}", kind: "document" },
  { app: "maillyticket", name: "MaillyTicket", table: "mlt_tickets", owner: "user_id", title: "subject", subtitle: "ticket_number", fields: ["subject", "ticket_number"], path: "/maillyticket/tickets?labItem={id}", kind: "text" },
  { app: "duplyless", name: "Duplyless", table: "dpl_projects", owner: "user_id", title: "name", subtitle: "target_url", fields: ["name", "target_url"], path: "/duplyless/project/{id}", kind: "project" },
  { app: "smartteams", name: "Smart Teams", table: "st_tasks", owner: "user_id", title: "title", subtitle: "status", fields: ["title", "status"], path: "/smartteams?labItem={id}", kind: "text" },
  { app: "skydoc", name: "SkyDoc", table: "skydoc_documents", owner: "user_id", title: "title", fields: ["title"], path: "/skydoc/doc/{id}", kind: "document" },
  { app: "skytab", name: "SkyTab", table: "skytab_sheets", owner: "user_id", title: "name", fields: ["name"], path: "/skytab/projet/{id}", kind: "document" },
  { app: "skycloud", name: "SkyCloud", table: "skycloud_files", owner: "user_id", title: "name", subtitle: "mime_type", fields: ["name", "mime_type"], path: "/sky/cloud?labItem={id}", kind: "file" },
  { app: "facturodoo", name: "FacturOdoo", table: "fo_invoices", owner: "user_id", title: "file_name", fields: ["file_name"], path: "/facturodoo/factures/{id}", kind: "document" },
  { app: "skytask", name: "SkyTask", table: "skytask_tasks", owner: "user_id", title: "title", subtitle: "status", fields: ["title", "status"], path: "/skytask?labItem={id}", kind: "text" },
];
// Reuse the existing BizContacts catalogue; each app's primary entity is the default.
export const labTargets: LabTarget[] = [...core, ...linkApps.filter(a => !core.some(c => c.app === a.slug)).flatMap(a => {
  const t = a.targets[0];
  return t ? [{ app: a.slug, name: a.name, table: t.table, owner: "user_id", title: t.labelField, fields: t.fields.filter(f => f !== "id"), path: t.path, kind: "text" as const }] : [];
})];
export function labTarget(app: string): LabTarget {
  const target = labTargets.find(t => t.app === app);
  if (!target) throw new Error("Application non prise en charge.");
  return target;
}
export const appSchema = z.string().refine(app => labTargets.some(t => t.app === app), "Application non prise en charge.");
export const refSchema = z.object({ app: appSchema, id: z.string().uuid() }).strict();
export const searchSchema = z.object({ query: z.string().trim().max(120), app: appSchema.optional() }).strict();
export const linkSchema = z.object({ sourceApp: appSchema, sourceId: z.string().uuid(), targetApp: appSchema, targetId: z.string().uuid(), relationType: z.string().trim().min(1).max(60).default("related") }).strict().refine(d => d.sourceApp !== d.targetApp || d.sourceId !== d.targetId, "Impossible de lier un élément à lui-même.");
export function searchPattern(query: string): string {
  return `%${query.replace(/[%_\\,()."']/g, " ").trim()}%`;
}
export function entityDto(target: LabTarget, row: Record<string, unknown>): LabEntity {
  const id = String(row.id);
  const title = target.app === "bizcontacts" ? [row.first_name, row.last_name].filter(Boolean).join(" ") : String(row[target.title] ?? "");
  return { app: target.app, type: target.table, id, title: title || target.name, subtitle: String(target.subtitle ? row[target.subtitle] ?? "" : ""), url: target.path.replace(/\{(\w+)\}/g, (_, key: string) => encodeURIComponent(String(row[key] ?? ""))) };
}
export const dispatchSchema = z.object({ source: refSchema, destination: z.enum(["skycloud", "duplyless", "skytask", "maillyticket", "bizcontacts", "facturodoo"]), targetId: z.string().uuid().optional(), pipelineId: z.string().uuid().optional() }).strict();
export type DispatchInput = z.infer<typeof dispatchSchema>;
export function dispatchDestinations(app: string): string[] {
  const kind = labTarget(app).kind;
  return [...(kind === "file" || kind === "document" ? ["skycloud"] : []), ...(app === "skydoc" || app === "duplyless" ? ["duplyless"] : []), ...(kind === "text" || kind === "document" ? ["skytask", "maillyticket"] : []), ...(app === "skysygn" || app === "facturodoo" || app === "skyvente" ? ["bizcontacts", "facturodoo"] : [])].filter(d => d !== app);
}

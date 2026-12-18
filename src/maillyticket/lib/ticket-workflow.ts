import { z } from "zod";
import { TICKET_STATUSES } from "./ticket-types";

export const qualificationSchema = z.object({
  enabled: z.boolean().default(false),
  requirements: z.string().trim().max(2000).default(""),
  tone: z.string().trim().max(500).default("Professionnel et cordial"),
  completeColumnId: z.string().default("in_progress"),
});

export const customColumnSchema = z.object({
  id: z.union([z.string().uuid(), z.enum(TICKET_STATUSES)]), name: z.string().trim().min(1).max(80),
  color: z.enum(["cyan", "violet", "mint", "amber", "pink", "blue"]),
  autoEmailEnabled: z.boolean().optional(),
  emailSubject: z.string().trim().max(300).optional(),
  emailBody: z.string().trim().max(20000).optional(),
  qualification: qualificationSchema.optional(),
});
export type CustomColumn = z.infer<typeof customColumnSchema>;
export const customColumnsSchema = z.array(customColumnSchema).refine(
  (columns) => new Set(columns.map((column) => column.id)).size === columns.length,
  "Colonnes dupliquées",
);
export function configuredColumns(value: unknown): CustomColumn[] {
  const parsed = customColumnsSchema.safeParse(value);
  return parsed.success ? parsed.data : [];
}
export function customColumns(value: unknown): CustomColumn[] {
  return configuredColumns(value).filter((column) => !TICKET_STATUSES.some((status) => status === column.id));
}
export function pipelineQualification(value: unknown) {
  return qualificationSchema.parse(configuredColumns(value).find((column) => column.id === "new")?.qualification ?? {});
}
export function renderEmailTemplate(template: string, variables: Record<string, string>) {
  return template.replace(/\{\{\s*(client_name|ticket_number|ticket_subject|column_name)\s*\}\}/g, (_, key: string) => variables[key] ?? "");
}
export function canArchive(status: string) { return status === "resolved"; }
export function isActiveTicket(ticket: { archived_at: string | null }) { return ticket.archived_at === null; }

export function messageIds(value: string) {
  return [...new Set(value.match(/<[^<>\s]+>/g) ?? [])];
}
export function mailHeader(form: FormData, name: string) {
  for (const [key, value] of form.entries()) {
    if (key.toLowerCase() === name.toLowerCase() && typeof value === "string") return value;
  }
  try {
    const headers: unknown = JSON.parse(String(form.get("message-headers") ?? "[]"));
    if (Array.isArray(headers)) {
      const match = headers.find((header: unknown) => Array.isArray(header) && typeof header[0] === "string" && header[0].toLowerCase() === name.toLowerCase());
      if (Array.isArray(match) && typeof match[1] === "string") return match[1];
    }
  } catch { /* Mailgun may omit parsed headers. */ }
  return "";
}
export function threadReferences(form: FormData) {
  return [...messageIds(mailHeader(form, "In-Reply-To")), ...messageIds(mailHeader(form, "References")).reverse()];
}
export function ticketNumberFromSubject(subject: string) {
  const number = subject.match(/\[#US-(\d+)\]/i)?.[1];
  return number ? Number(number) : null;
}
export function splitQuotedText(body: string) {
  const lines = body.split("\n");
  const index = lines.findIndex((line) => /^\s*>|^On .+wrote:\s*$|^Le .+écrit\s?:\s*$|^-{2,}\s*(Original Message|Message d'origine)/i.test(line));
  return index > 0 ? { text: lines.slice(0, index).join("\n").trimEnd(), quoted: lines.slice(index).join("\n") } : { text: body, quoted: "" };
}

/** A reply may omit requestId: the server then mints one, so a missing key never blocks the send. */
export const replyPayloadSchema = z.object({
  id: z.string().uuid(),
  message: z.string().trim().min(1).max(20000),
  subject: z.string().trim().max(300).optional(),
  requestId: z.string().uuid().optional(),
});
export type ReplyPayload = z.infer<typeof replyPayloadSchema>;
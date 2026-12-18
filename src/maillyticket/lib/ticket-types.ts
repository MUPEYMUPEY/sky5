import type { Tables } from "@/integrations/supabase/types";

export const TICKET_STATUSES = [
  "new",
  "in_progress",
  "waiting_client",
  "resolving",
  "resolved",
] as const;

export type TicketStatus = (typeof TICKET_STATUSES)[number];
export type Pipeline = Tables<"mlt_pipelines">;
export type Client = Tables<"mlt_clients">;
export type Profile = Tables<"mlt_profiles">;
export type Attachment = Tables<"mlt_ticket_attachments">;

export type Ticket = Pick<
  Tables<"mlt_tickets">,
  | "id"
  | "ticket_number"
  | "user_id"
  | "pipeline_id"
  | "client_id"
  | "subject"
  | "status"
  | "priority"
  | "source"
  | "sender_email"
  | "recipient_email"
  | "body_text"
  | "ai_summary"
  | "ai_detected"
  | "ai_status"
  | "mailgun_message_id"
  | "received_at"
  | "created_at"
  | "updated_at"
  | "archived_at"
  | "column_id"
  | "first_response_at"
  | "resolved_at"
  | "auto_reminder_count"
  | "last_auto_reminder_at"
  | "ai_missing_info"
  | "ai_suggested_response"
>;

export type WorkspaceData = {
  userId: string;
  email: string;
  profile: Profile | null;
  pipelines: Pipeline[];
  clients: Client[];
  tickets: Ticket[];
  attachments: Attachment[];
};

export type AiDetected = {
  first_name?: string | null;
  last_name?: string | null;
  full_name?: string | null;
  email?: string | null;
  phone?: string | null;
  company?: string | null;
  address?: string | null;
  subject?: string | null;
  summary?: string | null;
  priority?: "low" | "normal" | "high" | "urgent";
  missing_info?: string[];
  suggested_response?: string | null;
};

export const STATUS_LABELS: Record<TicketStatus, string> = {
  new: "Nouveau",
  in_progress: "En cours",
  waiting_client: "En attente client",
  resolving: "En résolution",
  resolved: "Résolu",
};

export function asAiDetected(value: unknown): AiDetected {
  return value && typeof value === "object" ? (value as AiDetected) : {};
}

export function ticketReference(ticket: Pick<Ticket, "ticket_number">) {
  return `#US-${String(ticket.ticket_number).padStart(4, "0")}`;
}

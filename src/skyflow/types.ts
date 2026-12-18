// SKY FLOW tables (sf_*) — not in the shared generated types.
export type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
type Row<T> = { Row: T; Insert: Partial<T>; Update: Partial<T>; Relationships: [] };
export type SfNode = { id: string; type?: string; position: { x: number; y: number }; data: { module: string; config: Record<string, string> } };
export type SfEdge = { id: string; source: string; target: string };
export type SfScenario = {
  id: string; user_id: string; name: string; description: string; is_active: boolean;
  trigger_type: "manual" | "schedule" | "webhook" | "event";
  trigger_config: Record<string, Json>;
  nodes: SfNode[]; edges: SfEdge[]; viewport: { x: number; y: number; zoom: number };
  last_run_at: string | null; next_run_at: string | null; last_run_status: string | null;
  run_count: number; created_at: string; updated_at: string;
};
export type SfStep = { nodeId: string; module: string; status: "succeeded" | "failed" | "skipped"; input?: Json; output?: Json; error?: string; ms: number };
export type SfRun = {
  id: string; scenario_id: string; user_id: string; trigger_type: string;
  status: "running" | "succeeded" | "failed" | "cancelled";
  started_at: string; finished_at: string | null; duration_ms: number | null;
  steps: SfStep[]; error_message: string | null; created_at: string;
};
export type SfWebhook = { id: string; scenario_id: string; user_id: string; token: string; is_active: boolean; created_at: string };
export type SfDedupKey = { id: string; scenario_id: string; user_id: string; dedup_key: string; created_at: string };
export type Database = {
  public: {
    Tables: { sf_scenarios: Row<SfScenario>; sf_runs: Row<SfRun>; sf_webhooks: Row<SfWebhook>; sf_dedup_keys: Row<SfDedupKey> };
    Views: Record<string, never>;
    Functions: { sf_claim_due_scenarios: { Args: { p_limit?: number }; Returns: SfScenario[] } };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

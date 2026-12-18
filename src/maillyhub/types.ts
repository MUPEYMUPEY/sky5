import type { Database as Global } from '@/integrations/supabase/types';
import type { AgentInput } from './lib/agent-input';
export type MaillyDatabase = Omit<Global,'public'> & {public: Omit<Global['public'],'Tables'|'Views'|'Functions'> & {
 Tables: Pick<Global['public']['Tables'],'mlh_agents'|'mlh_contacts'|'mlh_emails'|'mlh_conversations'|'mlh_activity_logs'|'mlh_knowledge_documents'|'mlh_peer_consultations'|'mlh_mailgun_webhook_events'>;
 Views: Pick<Global['public']['Views'],'mlh_dashboard_kpis'>;
 Functions: Pick<Global['public']['Functions'],'mlh_ingest_inbound_email'|'mlh_save_agent'|'mlh_prepare_outbound'|'mlh_search_knowledge'>;
}};
export type Agent = Global['public']['Tables']['mlh_agents']['Row'] & Omit<AgentInput,'status'>;
// Source-facing DTOs preserve the imported screens; database access uses only MaillyDatabase.
export type Database = {public:{Tables:{agents:{Row:Agent};knowledge_documents:Global['public']['Tables']['mlh_knowledge_documents'];emails:Global['public']['Tables']['mlh_emails']}}};

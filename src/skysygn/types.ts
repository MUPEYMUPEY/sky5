import type { Database as GlobalDatabase } from '@/integrations/supabase/types';
export type Database = Omit<GlobalDatabase, 'public'> & { public: Omit<GlobalDatabase['public'], 'Tables' | 'Functions' | 'Views'> & {
  Tables: Pick<GlobalDatabase['public']['Tables'], 'sygn_documents' | 'sygn_recipients' | 'sygn_audit_events' | 'sygn_document_templates' | 'sygn_clients'>;
  Functions: Pick<GlobalDatabase['public']['Functions'], 'sygn_share_document' | 'sygn_complete_signature' | 'sygn_client_document_access'>;
  Views: Record<never, never>;
} };
export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row'];

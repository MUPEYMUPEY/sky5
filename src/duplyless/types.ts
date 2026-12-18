import type { Database as GlobalDatabase } from '@/integrations/supabase/types';
export type Database = Omit<GlobalDatabase, 'public'> & {
  public: Omit<GlobalDatabase['public'], 'Tables' | 'Views' | 'Functions' | 'Enums'> & {
    Tables: Pick<GlobalDatabase['public']['Tables'], 'dpl_projects' | 'dpl_project_sections' | 'dpl_project_code_files' | 'dpl_scraping_runs' | 'dpl_studio_modifications' | 'dpl_ai_generated_images'>;
    Views: Record<never, never>;
    Functions: Record<never, never>;
    Enums: Record<never, never>;
  };
};

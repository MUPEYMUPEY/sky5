import type { SupabaseClient } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import type { MaillyDatabase } from '../types';
export const mlh = (client: SupabaseClient = supabase):SupabaseClient<MaillyDatabase> => client as unknown as SupabaseClient<MaillyDatabase>;

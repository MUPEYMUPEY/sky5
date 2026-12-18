import type { SupabaseClient } from '@supabase/supabase-js';
import { emitAppEvent } from '@/skyflow/lib/events.server';
/** Keep the original write outcome; emit only after a confirmed, changed stored status. */
export async function updateStoredProspect(db: SupabaseClient, owner: string, id: string, patch: Record<string, unknown>) {
  const { data: before, error: readError } = await db.from('psc_prospects').select('status').eq('id', id).eq('user_id', owner).maybeSingle();
  const result = await db.from('psc_prospects').update(patch).eq('id', id).eq('user_id', owner).select('id,status').maybeSingle();
  if (!readError && before && !result.error && result.data && before.status !== result.data.status)
    void emitAppEvent(db, owner, 'pascal:prospect_status_changed', result.data.id).catch(() => null);
  return result;
}

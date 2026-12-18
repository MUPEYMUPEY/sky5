import { sy } from '@/skysygn/lib/db';
import { getRequest } from '@tanstack/react-start/server';
import { supabaseAdmin } from '@/integrations/supabase/client.server';
import { normalizeEmail, canAccessSharedDocument } from './client-access';

export const clientAdmin = () => sy(supabaseAdmin);
export const requestOrigin = () => new URL(getRequest().url).origin;
export async function verifiedClient() {
  const bearer = getRequest().headers.get('authorization');
  if (!bearer?.startsWith('Bearer ')) throw new Error('Connexion client requise.');
  const { data, error } = await supabaseAdmin.auth.getUser(bearer.slice(7));
  if (error || !data.user?.email || !data.user.email_confirmed_at) throw new Error('Confirmez votre adresse email pour accéder aux documents.');
  return { id: data.user.id, email: normalizeEmail(data.user.email) };
}
export async function authorizedRecipient(recipientId: string) {
  const user = await verifiedClient();
  const { data: r, error } = await sy(supabaseAdmin).from('sygn_recipients').select('*').eq('id', recipientId).single();
  if (error || !r || normalizeEmail(r.email) !== user.email) throw new Error('Document inaccessible.');
  const { data: clients, error: clientError } = await clientAdmin().from('sygn_clients').select('owner_id,email').eq('owner_id', r.owner_id);
  if (clientError || !canAccessSharedDocument(user.email, r.owner_id, clients ?? [], [r])) throw new Error('Votre accès à ce document n’est pas autorisé.');
  return r;
}

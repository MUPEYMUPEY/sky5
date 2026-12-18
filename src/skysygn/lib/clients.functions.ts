import { sy } from '@/skysygn/lib/db';
import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { z } from 'zod';
import { clientSchema, normalizeEmail } from './client-access';

export const listClients = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const db = sy(context.supabase);
  const { data, error } = await db.from('sygn_clients').select('*').eq('owner_id', context.userId).order('created_at', { ascending: false }).limit(1000);
  if (error) throw new Error('Impossible de charger les clients autorisés.');
  return data;
});
export const addClient = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator(v => clientSchema.parse(v)).handler(async ({ data, context }) => {
    const db = sy(context.supabase);
    const { data: existing, error: lookupError } = await db.from('sygn_clients').select('id,email').eq('owner_id', context.userId).limit(1000);
    if (lookupError) throw new Error('Impossible de vérifier les clients.');
    if (existing.some(c => normalizeEmail(c.email) === data.email)) throw new Error('Cette adresse est déjà autorisée.');
    const { data: client, error } = await db.from('sygn_clients').insert({ ...data, owner_id: context.userId }).select('*').single();
    if (error || !client) throw new Error('Impossible d’ajouter ce client.');
    return client;
  });
export const removeClient = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator(v => z.object({ id: z.uuid() }).parse(v)).handler(async ({ data, context }) => {
    const db = sy(context.supabase);
    const { data: deleted, error } = await db.from('sygn_clients').delete().eq('id', data.id).eq('owner_id', context.userId).select('id').single();
    if (error || !deleted) throw new Error('Impossible de retirer cette autorisation.');
    return { removed: true };
  });

export const listClientDocuments = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { verifiedClient, clientAdmin } = await import('./client-auth.server');
  const user = await verifiedClient();
  const { data: clients, error: accessError } = await clientAdmin().from('sygn_clients').select('owner_id,email').eq('email', user.email).limit(1000);
  if (accessError) throw new Error('Impossible de vérifier votre accès client.');
  const owners = [...new Set(clients.filter(c => normalizeEmail(c.email) === user.email).map(c => c.owner_id))];
  if (!owners.length) throw new Error('Votre adresse n’est pas autorisée à accéder à cet espace.');
  const { data: recipients, error } = await sy(context.supabase).from('sygn_recipients').select('id,document_id,email,owner_id,signed_at,expires_at').in('owner_id', owners);
  if (error) throw new Error('Impossible de charger les documents.');
  const own = recipients.filter(r => normalizeEmail(r.email) === user.email);
  if (!own.length) return [];
  const { data: docs, error: docError } = await sy(context.supabase).from('sygn_documents').select('id,title,status,created_at,owner_id').in('id', own.map(r => r.document_id)).neq('status', 'draft').order('created_at', { ascending: false }).limit(1000);
  if (docError) throw new Error('Impossible de charger les documents.');
  return own.flatMap(r => { const doc = docs.find(d => d.id === r.document_id); return doc ? [{ ...doc, recipientId: r.id, signedAt: r.signed_at }] : []; });
});
export const downloadClientDocument = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator(v => z.object({ recipientId: z.uuid() }).parse(v)).handler(async ({ data }) => {
    const { authorizedRecipient } = await import('./client-auth.server');
    const r = await authorizedRecipient(data.recipientId);
    const { buildSignedPdf } = await import('./signed-pdf.server');
    const pdf = await buildSignedPdf(r.document_id);
    return { base64: Buffer.from(pdf.bytes).toString('base64'), title: pdf.title };
  });
export const sendSigningInvitation = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator(v => z.object({ token: z.string().regex(/^[a-f0-9]{64}$/) }).parse(v)).handler(async ({ data, context }) => {
    const fingerprint = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data.token)))).map(b => b.toString(16).padStart(2, '0')).join('');
    const { data: r } = await sy(context.supabase).from('sygn_recipients').select('document_id,email,name,expires_at,signed_at').eq('token_hash', fingerprint).eq('owner_id', context.userId).single();
    if (!r || r.signed_at || new Date(r.expires_at).getTime() <= Date.now()) throw new Error('Lien inaccessible ou expiré.');
    const { data: doc } = await sy(context.supabase).from('sygn_documents').select('title').eq('id', r.document_id).eq('owner_id', context.userId).single();
    if (!doc) throw new Error('Document inaccessible.');
    const { sendMail } = await import('./mailgun.server');
    const { requestOrigin } = await import('./client-auth.server');
    const origin = requestOrigin();
    await sendMail(context.userId, { to: r.email, subject: `Document à signer : ${doc.title}`, text: `Bonjour ${r.name},\n\nVous êtes invité à signer « ${doc.title} » :\n${origin}/skysygn-sign/${data.token}\n\nCe lien de signature est personnel.` });
    return { accepted: true };
  });

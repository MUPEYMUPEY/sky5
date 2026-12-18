import { sy } from '@/skysygn/lib/db';
import { createServerFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { z } from 'zod';
import { signingTarget, normalizeEmail } from './client-access';
import { fieldsSchema, recipientSchema, signatureSchema, MAX_FILE_SIZE, isDrawnSignature } from './signing-schema';

const accessSchema = z.object({ token: z.string().regex(/^[a-f0-9]{64}$/).optional(), recipientId: z.uuid().optional() }).refine(signingTarget, 'Accès invalide.');
const clientSignatureSchema = signatureSchema.omit({ token: true }).extend({ token: z.string().regex(/^[a-f0-9]{64}$/).optional(), recipientId: z.uuid().optional() }).refine(signingTarget, 'Accès invalide.');
async function resolveRecipient(data: { token?: string | undefined; recipientId?: string | undefined }) {
  if (data.recipientId) {
    const { authorizedRecipient } = await import('./client-auth.server');
    return authorizedRecipient(data.recipientId);
  }
  if (!data.token) throw new Error('Lien invalide.');
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { data: r } = await sy(supabaseAdmin).from('sygn_recipients').select('*').eq('token_hash', await hash(data.token)).single();
  if (!r || new Date(r.expires_at).getTime() < Date.now()) throw new Error('Lien invalide ou expiré.');
  return r;
}

const idSchema = z.object({ id: z.uuid() });
async function hash(value: string | Uint8Array) {
  const bytes = typeof value === 'string' ? new TextEncoder().encode(value) : value;
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', Uint8Array.from(bytes).buffer))).map(b => b.toString(16).padStart(2, '0')).join('');
}

export const registerDocument = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator((v) => z.object({ title: z.string().trim().min(1).max(200), path: z.string().max(300) }).parse(v))
  .handler(async ({ data, context }) => {
    const { registerDocumentForOwner } = await import('./document-tools.server');
    return registerDocumentForOwner(data, context);
  });
export const saveFields = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator(v => z.object({ id: z.uuid(), fields: fieldsSchema }).parse(v))
  .handler(async ({ data, context }) => {
    const { data: doc } = await sy(context.supabase).from('sygn_documents').select('page_count').eq('id', data.id).eq('owner_id', context.userId).single();
    if (!doc || data.fields.some(f => f.page > doc.page_count || f.x + f.width > 1 || f.y + f.height > 1)) throw new Error('Champ en dehors du document.');
    const { data: updated, error } = await sy(context.supabase).from('sygn_documents').update({ fields: data.fields }).eq('id', data.id).eq('owner_id', context.userId).eq('status', 'draft').select('id').single();
    if (error || !updated) throw new Error('Le document partagé ne peut plus être modifié.');
    const { emitAppEvent } = await import('@/skyflow/lib/events.server');
    void emitAppEvent(context.supabase, context.userId, 'skysygn:fields_updated', updated.id).catch(() => null);
    return { saved: true };
  });

export const shareDocument = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator(v => z.object({ id: z.uuid(), fields: fieldsSchema, recipients: z.array(recipientSchema).min(1).max(10) }).parse(v))
  .handler(async ({ data, context }) => {
    const { shareDocumentForOwner } = await import('./document-tools.server');
    return shareDocumentForOwner(data, context);
  });
export const renewLink = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator(v => idSchema.parse(v)).handler(async ({ data, context }) => {
    const { renewLinkForOwner } = await import('./document-tools.server');
    return renewLinkForOwner(data, context);
  });
export const getSigningDocument = createServerFn({ method: 'POST' }).inputValidator(v => accessSchema.parse(v))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const r = await resolveRecipient(data);
    const { data: doc } = await sy(supabaseAdmin).from('sygn_documents').select('*').eq('id', r.document_id).single();
    if (!doc || doc.status === 'draft') throw new Error('Document indisponible.');
    const { data: file, error } = await supabaseAdmin.storage.from('skysygn-documents').createSignedUrl(doc.storage_path, 300);
    if (error || !file) throw new Error('Le document n’est pas disponible.');
    return { title: doc.title, pages: doc.page_count, fields: fieldsSchema.parse(doc.fields).filter(f => f.signer === r.signer_index), name: r.name, signedAt: r.signed_at, url: file.signedUrl, status: doc.status };
  });

export const submitSignature = createServerFn({ method: 'POST' }).inputValidator(v => clientSignatureSchema.parse(v))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const r = await resolveRecipient(data);
    if (r.signed_at) throw new Error('Document déjà signé.');
    const { data: doc } = await sy(supabaseAdmin).from('sygn_documents').select('*').eq('id', r.document_id).single();
    if (!doc || doc.status !== 'pending') throw new Error('Le document ne peut plus être signé.');
    const ownFields = fieldsSchema.parse(doc.fields).filter(f => f.signer === r.signer_index);
    const values: Record<string,string> = {};
    for (const f of ownFields) {
      const value = data.values[f.id]?.trim();
      if (f.kind === 'date') values[f.id] = new Date().toISOString().slice(0,10);
      else if (!value || (f.kind === 'checkbox' && value !== 'Oui')) throw new Error('Remplissez tous les champs obligatoires.');
      else if (value.length > 500 && !((f.kind === 'signature' || f.kind === 'initials') && isDrawnSignature(value))) throw new Error('Valeur trop longue.');
      else values[f.id] = value;
    }
    const request = getRequest();
    // Never trust browser-supplied IPs or arbitrary forwarded headers. Null means unavailable.
    const ip = request.headers.get('cf-connecting-ip');
    const agent = request.headers.get('user-agent')?.slice(0,500) ?? 'Non disponible';
    const { data: signedAt, error } = await sy(supabaseAdmin).rpc('sygn_complete_signature', { p_recipient: r.id, p_name: data.name, p_values: values, p_ip: ip ?? 'Non disponible', p_agent: agent, p_geo: data.geo ?? null });
    if (error) throw new Error('La signature n’a pas été enregistrée : le lien est expiré ou déjà utilisé.');
    let emailWarning: string | null = null;
    const { data: completed } = await sy(supabaseAdmin).from('sygn_documents').select('status').eq('id', doc.id).single();
    if (completed?.status === 'signed') {
      // Le destinataire et le propriétaire proviennent du document vérifié, jamais du navigateur.
      const { notifyLabEvent } = await import('@/lib/lab-bus.server');
      void notifyLabEvent({ supabase: supabaseAdmin, userId: doc.owner_id }, { eventType: 'sygn:signed', sourceApp: 'skysygn', payload: { id: doc.id, title: doc.title.slice(0, 300) } }).catch(() => null);
      try {
        const { buildSignedPdf } = await import('./signed-pdf.server');
        const { sendMail } = await import('./mailgun.server');
        const pdf = await buildSignedPdf(doc.id);
        const { data: all, error: recipientsError } = await sy(supabaseAdmin).from('sygn_recipients').select('email').eq('document_id', doc.id);
        if (recipientsError || !all) throw new Error('Destinataires indisponibles.');
        const outcomes = await Promise.allSettled([...new Set(all.map(item => normalizeEmail(item.email)))].map(to => sendMail(doc.owner_id, { to, subject: `Document signé : ${doc.title}`, text: `Tous les destinataires ont signé « ${doc.title} ». Vous trouverez le PDF final en pièce jointe.`, attachment: { bytes: pdf.bytes, name: pdf.title } })));
        if (outcomes.some(result => result.status === 'rejected')) emailWarning = 'La signature est enregistrée, mais certains emails n’ont pas été envoyés. Le PDF reste disponible au téléchargement.';
      } catch { emailWarning = 'La signature est enregistrée, mais l’email du PDF n’a pas pu être envoyé. Le PDF reste disponible au téléchargement.'; }
    }
    return { signedAt, emailWarning };
  });

export const exportSignedDocument = createServerFn({ method: 'POST' })
  .inputValidator(v => z.object({ id: z.uuid().optional(), token: z.string().regex(/^[a-f0-9]{64}$/).optional() }).refine(v => Boolean(v.id) !== Boolean(v.token)).parse(v))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    let documentId: string;
    if (data.token) {
      const { data: r } = await sy(supabaseAdmin).from('sygn_recipients').select('document_id,expires_at').eq('token_hash', await hash(data.token)).single();
      if (!r || new Date(r.expires_at).getTime() < Date.now()) throw new Error('Lien invalide.');
      documentId = r.document_id;
    } else {
      const authorization = getRequest().headers.get('authorization');
      if (!data.id || !authorization?.startsWith('Bearer ')) throw new Error('Connexion requise.');
      const { data: auth, error } = await supabaseAdmin.auth.getUser(authorization.slice(7));
      if (error || !auth.user) throw new Error('Connexion requise.');
      const { data: owned } = await sy(supabaseAdmin).from('sygn_documents').select('id').eq('id', data.id).eq('owner_id', auth.user.id).single();
      if (!owned) throw new Error('Document inaccessible.');
      documentId = owned.id;
    }
    const { buildSignedPdf } = await import('./signed-pdf.server');
    const pdf = await buildSignedPdf(documentId);
    return { base64: Buffer.from(pdf.bytes).toString('base64'), title: pdf.title, hash: pdf.hash };
  });

export const analyzeDocument = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator(v => idSchema.parse(v)).handler(async ({ data, context }) => {
    const { analyzeDocumentForOwner } = await import('./document-tools.server');
    return analyzeDocumentForOwner(data, context);
  });
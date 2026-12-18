import { getUserMailgunConfig } from '@/lib/mailgun.server';
// Only call after verifying document ownership or a valid recipient token.
export async function sendMail(ownerId: string, { to, subject, text, attachment }: {
  to: string; subject: string; text: string; attachment?: { bytes: Uint8Array; name: string };
}) {
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const config = await getUserMailgunConfig(supabaseAdmin, ownerId);
  if (!config) throw new Error('Configurez Mailgun dans les paramètres du Laboratoire pour envoyer les invitations.');
  const base = new URL(config.apiBase);
  if (!['https://api.mailgun.net', 'https://api.eu.mailgun.net'].includes(base.origin) || base.pathname !== '/' || base.username || base.password || base.search || base.hash) throw new Error('Configuration Mailgun invalide.');
  if (!/^[a-z0-9.-]+$/i.test(config.domain)) throw new Error('Domaine Mailgun invalide.');
  const from = config.fromEmail ?? `SkySygn <postmaster@${config.domain}>`;
  if (/[\r\n]/.test(from)) throw new Error('Expéditeur Mailgun invalide.');
  const body = new FormData();
  body.set('from', from); body.set('to', to); body.set('subject', subject); body.set('text', text);
  if (attachment) body.set('attachment', new Blob([Uint8Array.from(attachment.bytes).buffer], { type: 'application/pdf' }), attachment.name);
  const response = await fetch(`${base.origin}/v3/${encodeURIComponent(config.domain)}/messages`, {
    method: 'POST', redirect: 'manual', headers: { Authorization: `Basic ${btoa(`api:${config.apiKey}`)}` }, body,
  });
  if (!response.ok) throw new Error(`Mailgun n’a pas accepté l’email (code ${response.status}).`);
  return { accepted: true };
}

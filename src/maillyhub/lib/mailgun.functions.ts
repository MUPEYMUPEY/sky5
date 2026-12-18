import { mlh } from './db';
import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { composeInput, referencesFor, replySubject } from './mail-input';
import { sendViaMailgun } from './mailgun.server';

export const sendEmail = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((input: unknown) => composeInput.parse(input)).handler(async ({ data, context }) => {
  const {userId}=context;const supabase=mlh(context.supabase);
  const cfg=await (await import('./mailgun.server')).ownerMailgun(userId);
  if(!cfg)throw new Error('Configurez Mailgun dans le Laboratoire.');const domain=cfg.domain;
  const owned=await supabase.from('mlh_agents').select('domain').eq('id',data.agentId).eq('user_id',userId).single();if(owned.error||owned.data.domain!==domain)throw new Error('Le domaine de cet agent doit correspondre à votre connexion Mailgun.');
  let parent: { mailgun_message_id: string | null; references_header: string | null; subject: string } | null = null;
  if (data.replyToEmailId) {
    const r = await supabase.from('mlh_emails').select('mailgun_message_id,references_header,subject').eq('id', data.replyToEmailId).eq('user_id', userId).eq('agent_id', data.agentId).maybeSingle();
    if (r.error) throw new Error(r.error.message);
    if (!r.data) throw new Error('E-mail d’origine introuvable pour cet agent.');
    parent = r.data;
  }
  const subject = parent ? replySubject(data.subject) : data.subject;
  const inReplyTo = parent?.mailgun_message_id ?? null;
  const references = referencesFor(parent);
  const prepared = await supabase.rpc('mlh_prepare_outbound', { p_agent_id: data.agentId, p_to_address: data.to, p_to_name: data.toName ?? '', p_subject: subject, p_body_plain: data.body, ...(inReplyTo ? { p_in_reply_to: inReplyTo } : {}) });
  if (prepared.error) throw new Error(prepared.error.message);
  const out = prepared.data as { email_id: string; from_header: string; conversation_id: string };
  const messageId = `<${crypto.randomUUID()}@${domain}>`;
  try {
    const sent = await sendViaMailgun(userId,{ from: out.from_header, to: data.to, subject, text: data.body, messageId, inReplyTo, references });
    await supabase.from('mlh_emails').update({ status: 'sent', mailgun_message_id: messageId, references_header: references, is_read: true, metadata: { mailgun_response: sent.response } }).eq('id', out.email_id).eq('user_id', userId);
  } catch (e) {
    await supabase.from('mlh_emails').update({ status: 'failed', mailgun_message_id: messageId }).eq('id', out.email_id).eq('user_id', userId);
    await supabase.from('mlh_activity_logs').insert({ user_id: userId, agent_id: data.agentId, conversation_id: out.conversation_id, email_id: out.email_id, action: 'email_failed', description: `Échec d’envoi à ${data.to}`, metadata: { error: e instanceof Error ? e.message : 'unknown' } });
    throw e;
  }
  if (data.draftId) await supabase.from('mlh_emails').delete().eq('id', data.draftId).eq('user_id', userId).eq('direction', 'draft');
  return { emailId: out.email_id };
});

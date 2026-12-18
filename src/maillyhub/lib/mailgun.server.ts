import { getUserMailgunConfig } from '@/lib/mailgun.server';
import { supabaseAdmin } from '@/integrations/supabase/client.server';
export const ownerMailgun=(userId:string)=>getUserMailgunConfig(supabaseAdmin,userId);
export type OutboundMail={from:string;to:string;subject:string;text:string;messageId:string;inReplyTo:string|null;references:string|null};
export async function sendViaMailgun(userId:string,mail:OutboundMail){
 const cfg=await ownerMailgun(userId);if(!cfg)throw new Error('Configurez Mailgun dans le Laboratoire.');
 const form=new URLSearchParams({from:mail.from,to:mail.to,subject:mail.subject,text:mail.text,'h:Message-Id':mail.messageId});
 if(mail.inReplyTo)form.set('h:In-Reply-To',mail.inReplyTo);if(mail.references)form.set('h:References',mail.references);
 const res=await fetch(`${cfg.apiBase}/v3/${cfg.domain}/messages`,{method:'POST',headers:{Authorization:`Basic ${btoa(`api:${cfg.apiKey}`)}`,'Content-Type':'application/x-www-form-urlencoded'},body:form});
 const response=await res.text();if(!res.ok){console.error(`Mailgun [${res.status}]: ${response}`);throw new Error(`Mailgun a refusé l’envoi (${res.status}).`);}return {domain:cfg.domain,response};
}

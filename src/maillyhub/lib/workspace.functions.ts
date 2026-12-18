import { mlh } from './db';
import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { workspaceInput } from './workspace-input';
import { composeInput, emailActionInput } from './mail-input';
export const getWorkspace = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((input:unknown)=>workspaceInput.parse(input)).handler(async({data,context})=>{
 const {userId}=context;const supabase=mlh(context.supabase); const from=data.page*50;
 const contacts=await (data.section==='contacts'?supabase.from('mlh_contacts').select('*').eq('user_id',userId).order('last_contact_at',{ascending:false}).range(from,from+49):Promise.resolve({data:[],error:null}));
 let emailQuery=supabase.from('mlh_emails').select('*').eq('user_id',userId).order('created_at',{ascending:false}).range(from,from+49);
 if(data.agentId) emailQuery=emailQuery.eq('agent_id',data.agentId);
 if(data.conversationId) emailQuery=emailQuery.eq('conversation_id',data.conversationId);
 const emails=await (data.agentId&&(data.section==='boite-reception'||data.conversationId)?emailQuery:Promise.resolve({data:[],error:null}));
 const conversations=await(data.section==='conversations'?supabase.from('mlh_conversations').select('*').eq('user_id',userId).order('last_message_at',{ascending:false}).range(from,from+49):Promise.resolve({data:[],error:null}));
 let logs=supabase.from('mlh_activity_logs').select('*').eq('user_id',userId).order('created_at',{ascending:false}).range(from,from+49);
 if(data.contactId) logs=logs.eq('contact_id',data.contactId);
 const activity=await(data.section==='activite'||data.contactId?logs:Promise.resolve({data:[],error:null}));
 for(const r of [contacts,emails,conversations,activity]) if(r.error) throw new Error(r.error.message);
 const cfg=data.section==='parametres'?await (await import('./mailgun.server')).ownerMailgun(userId):null;
 return {contacts:(contacts.data??[]).map(c=>({...c,score:c.opportunity_score})),emails:emails.data??[],conversations:conversations.data??[],activity:activity.data??[],configuration:data.section==='parametres'?{mailgun: Boolean(cfg),inbound:Boolean(cfg?.signingKey),ai:Boolean(process.env['LOVABLE_API_KEY'])}:null};
});

export const saveDraft = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((input:unknown)=>composeInput.parse(input)).handler(async({data,context})=>{
 const {userId}=context;const supabase=mlh(context.supabase);
 const agent=await supabase.from('mlh_agents').select('id,name,alias,domain').eq('id',data.agentId).eq('user_id',userId).single();
 if(agent.error) throw new Error('Agent introuvable.');
 const row={subject:data.subject,body_plain:data.body,to_address:data.to,to_name:data.toName??null};
 const saved=data.draftId
  ? await supabase.from('mlh_emails').update(row).eq('id',data.draftId).eq('user_id',userId).eq('agent_id',data.agentId).eq('direction','draft').select('id').single()
  : await supabase.from('mlh_emails').insert({...row,user_id:userId,agent_id:data.agentId,direction:'draft',status:'draft',is_read:true,from_address:`${agent.data.alias}@${agent.data.domain}`,from_name:agent.data.name}).select('id').single();
 if(saved.error) throw new Error(saved.error.message);
 const log=await supabase.from('mlh_activity_logs').insert({user_id:userId,email_id:saved.data.id,action:data.draftId?'draft_updated':'draft_created',description:`Brouillon « ${data.subject} » enregistré pour ${agent.data.name}`,metadata:{agent_id:data.agentId}});
 if(log.error) throw new Error(log.error.message);
 if(!data.draftId) void import('@/skyflow/lib/events.server').then(m => m.emitAppEvent(context.supabase, userId, 'maillyhub:draft_created', saved.data.id)).catch(() => null);
 return {id:saved.data.id};
});

export const manageEmail = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((input:unknown)=>emailActionInput.parse(input)).handler(async({data,context})=>{
 const {userId}=context;const supabase=mlh(context.supabase);
 const email=await supabase.from('mlh_emails').select('id,subject,agent_id,contact_id,conversation_id').eq('id',data.id).eq('user_id',userId).single();
 if(email.error) throw new Error('E-mail introuvable.');
 const log=await supabase.from('mlh_activity_logs').insert({user_id:userId,contact_id:email.data.contact_id,conversation_id:email.data.conversation_id,email_id:data.action==='archive'?data.id:null,action:data.action==='archive'?'email_archived':'email_deleted',description:`E-mail « ${email.data.subject} » ${data.action==='archive'?'archivé':'supprimé'} par l’utilisateur`,metadata:{agent_id:email.data.agent_id,email_id:data.id}});
 if(log.error) throw new Error(log.error.message);
 const r=data.action==='archive'?await supabase.from('mlh_emails').update({status:'archived',is_archived:true}).eq('id',data.id).eq('user_id',userId):await supabase.from('mlh_emails').delete().eq('id',data.id).eq('user_id',userId);
 if(r.error) throw new Error(r.error.message);
 if(data.action==='archive') void import('@/skyflow/lib/events.server').then(m => m.emitAppEvent(context.supabase, userId, 'maillyhub:email_archived', data.id)).catch(() => null);
 return {ok:true};
});

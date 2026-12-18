import { mlh } from './db';
import { agentRecord } from './agent-record';
import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { agentInput } from './agent-input';
import { agentActionInput } from './workspace-input';
export const getDashboard = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
 const {userId}=context; const supabase=mlh(context.supabase);
 const countEmails = (direction: string) => supabase.from('mlh_emails').select('id', { count: 'exact', head: true }).eq('user_id', userId).eq('direction', direction);
 const results = await Promise.all([
 supabase.from('mlh_agents').select('*').eq('user_id',userId).order('created_at',{ascending:false}).limit(100),
 supabase.from('mlh_contacts').select('id,name,company,email,source,last_contact_at,enriched_by_agent_id,status').eq('user_id',userId).order('last_contact_at',{ascending:false}).limit(50),
 supabase.from('mlh_emails').select('id,subject,from_address,created_at,agent_id').eq('user_id',userId).order('created_at',{ascending:false}).limit(5),
 supabase.from('mlh_conversations').select('id,subject,last_message_at,agent_id').eq('user_id',userId).in('status',['open','waiting_agent','waiting_reply']).order('last_message_at',{ascending:false}).limit(5),
 supabase.from('mlh_activity_logs').select('id,description,created_at,agent_explanation').eq('user_id',userId).order('created_at',{ascending:false}).limit(5),
 supabase.from('mlh_dashboard_kpis').select('*').eq('user_id',userId).maybeSingle(),
 Promise.resolve({data: {full_name: typeof context.claims['user_metadata'] === 'object' && context.claims['user_metadata'] ? String((context.claims['user_metadata'] as Record<string,unknown>)['full_name']??'') : '',email: String(context.claims['email']??''),mailgun_domain: (await (await import('./mailgun.server')).ownerMailgun(userId))?.domain??null},error:null}),
 countEmails('inbound'), countEmails('outbound'),
 supabase.from('mlh_emails').select('id',{count:'exact',head:true}).eq('user_id',userId).eq('direction','inbound').eq('is_read',false),
 ]);
 for(const result of results) if(result.error) throw new Error(result.error.message);
 const [agents,contacts,emails,conversations,activity,kpis,profile,inbound,outbound,unread] = results;
 return { userId,agents:(agents?.data??[]).map(agentRecord),contacts:contacts?.data??[],emails:emails?.data??[],conversations:conversations?.data??[],activity:activity?.data??[],kpis:kpis?.data,profile:profile?.data,inbound:inbound?.count??0,outbound:outbound?.count??0,unread:unread?.count??0 };
});
export const createAgent = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((input: unknown) => agentInput.parse(input)).handler(async ({ data,context }) => {
 const result = await mlh(context.supabase).rpc('mlh_save_agent',{p_id:crypto.randomUUID(),p_action:'create',p_agent:data});
 if(result.error) throw new Error(result.error.code === '23505' ? 'Cet alias e-mail est déjà utilisé.' : result.error.message);
 return result.data;
});

export const manageAgent = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator((input: unknown) => agentActionInput.parse(input)).handler(async ({data,context}) => {
 const result = await mlh(context.supabase).rpc('mlh_save_agent', {p_id:data.id,p_action:data.action,p_agent:data.action==='update'?data.agent:{}});
 if(result.error) throw new Error(result.error.code==='23505'?'Cet alias est déjà utilisé.':result.error.message);
 return result.data;
});

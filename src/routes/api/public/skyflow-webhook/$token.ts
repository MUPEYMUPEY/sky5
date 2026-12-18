import { createFileRoute } from '@tanstack/react-router';
export const Route = createFileRoute('/api/public/skyflow-webhook/$token')({server:{handlers:{POST:async({request,params})=>{
 const reply=(body:Record<string,unknown>,status:number)=>Response.json(body,{status,headers:{'cache-control':'no-store'}});
 if(!/^[a-zA-Z0-9_-]{20,200}$/.test(params.token))return reply({error:'Webhook introuvable.'},404);
 try{
  const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
  const {sf}=await import('@/skyflow/lib/db');
  const db=sf(supabaseAdmin);
  const {data:hook,error:hookError}=await db.from('sf_webhooks').select('*').eq('token',params.token).eq('is_active',true).maybeSingle();
  if(hookError) return reply({error:'Service indisponible.'},503);
  if(!hook)return reply({error:'Webhook introuvable.'},404);
  const {data:scenario,error:scenarioError}=await db.from('sf_scenarios').select('*').eq('id',hook.scenario_id).eq('user_id',hook.user_id).maybeSingle();
  const {canRunWebhook}=await import('@/skyflow/lib/webhook-policy');
  if(scenarioError)return reply({error:'Service indisponible.'},503);
  if(!scenario||!canRunWebhook(hook,scenario))return reply({error:'Webhook inactif.'},404);
  if(!request.headers.get('content-type')?.toLowerCase().includes('application/json'))return reply({error:'Un corps JSON est requis.'},415);
  const reader=request.body?.getReader();if(!reader)return reply({error:'Corps JSON manquant.'},400);
  const chunks:Uint8Array[]=[];let length=0;
  while(true){const result=await reader.read();if(result.done)break;length+=result.value.byteLength;if(length>20000){await reader.cancel();return reply({error:'Corps trop volumineux.'},413);}chunks.push(result.value);}
  const bytes=new Uint8Array(length);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
  let payload:unknown;try{payload=JSON.parse(new TextDecoder().decode(bytes));}catch{return reply({error:'JSON invalide.'},400);}
  const {runScenario}=await import('@/skyflow/lib/engine.server');
  const result=await runScenario(supabaseAdmin,scenario,'webhook',payload);
  return reply({runId:result.runId,status:result.status},result.status==='succeeded'?200:422);
 }catch{return reply({error:'Service indisponible.'},503);}
}}}});

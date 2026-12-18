import type { Database as Global } from '@/integrations/supabase/types';
import type { Agent } from '../types';
import { AGENT_TOOLS } from './agent-input';
export function agentRecord(row:Global['public']['Tables']['mlh_agents']['Row']):Agent {
 let config:Record<string,unknown>={};
 try {const value:unknown=JSON.parse(row.system_prompt);if(value&&typeof value==='object'&&!Array.isArray(value)&&'format' in value&&value.format==='maillyhub-v1')config=value as Record<string,unknown>;}catch{/* Existing plain-text system prompts remain intact. */}
 const text=(key:string)=>typeof config[key]==='string'?config[key] as string:'';
 return {...row,role_title:row.role,personality:text('personality'),competencies:text('competencies'),objective:text('objective')||row.system_prompt,send_mode:config['send_mode']==='autonomous'?'autonomous':'draft',tools:row.tools_enabled.filter((tool):tool is Agent['tools'][number]=>(AGENT_TOOLS as readonly string[]).includes(tool))};
}

import { describe, it, expect } from 'vitest';
import { canRunWebhook } from './webhook-policy';
const hook={user_id:'owner',scenario_id:'scenario',is_active:true};
const scenario={user_id:'owner',id:'scenario',is_active:true,trigger_type:'webhook' as const};
describe('SKY FLOW webhook isolation',()=>{
 it('accepts the active token for its owner’s webhook scenario',()=>expect(canRunWebhook(hook,scenario)).toBe(true));
 it('rejects a different owner',()=>expect(canRunWebhook(hook,{...scenario,user_id:'other'})).toBe(false));
 it('rejects an inactive token',()=>expect(canRunWebhook({...hook,is_active:false},scenario)).toBe(false));
 it('rejects an inactive scenario',()=>expect(canRunWebhook(hook,{...scenario,is_active:false})).toBe(false));
 it('rejects a different scenario',()=>expect(canRunWebhook(hook,{...scenario,id:'other'})).toBe(false));
 it('rejects a manual trigger',()=>expect(canRunWebhook(hook,{...scenario,trigger_type:'manual'})).toBe(false));
});

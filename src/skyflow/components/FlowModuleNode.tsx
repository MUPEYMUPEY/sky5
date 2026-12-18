import { memo } from 'react';
import { Handle, Position, type Node, type NodeProps } from '@xyflow/react';
import { Workflow, Play, Clock3, Webhook, Filter, Variable, ListChecks, Contact, Link2, Globe, Check, X, LoaderCircle, Circle } from 'lucide-react';
import { moduleById } from '../lib/modules';
import type { SfNode, SfStep } from '../types';
export type ModuleNode = Node<SfNode['data'] & { status?: SfStep['status'] | 'running' | 'pending' }, 'module'>;
export function ModuleIcon({ module, ...props }: { module: string; className?: string }) {
  const Icon = module === 'trigger.manual' ? Play : module === 'trigger.schedule' ? Clock3 : module === 'trigger.webhook' ? Webhook : module === 'logic.filter' ? Filter : module === 'logic.set' ? Variable : module.startsWith('skytask.') ? ListChecks : module.startsWith('bizcontacts.') ? Contact : module.startsWith('skylynk.') ? Link2 : module === 'http.request' ? Globe : Workflow;
  return <Icon {...props} />;
}
export const FlowModuleNode = memo(function FlowModuleNode({ data, selected, isConnectable }: NodeProps<ModuleNode>) {
  const def = moduleById(data.module);
  const StateIcon = data.status === 'succeeded' ? Check : data.status === 'failed' ? X : data.status === 'running' ? LoaderCircle : Circle;
  return <div className={`sf-node ${selected ? 'selected' : ''}`} data-app={def?.app} data-status={data.status}>
    {def?.kind !== 'trigger' && <Handle type="target" position={Position.Left} isConnectable={isConnectable} />}
    <div className="sf-pebble"><ModuleIcon module={data.module} />{data.status && <span className="sf-state" title={data.status === 'succeeded' ? 'Succès' : data.status === 'failed' ? 'Erreur' : data.status === 'running' ? 'En cours' : 'En attente'}><StateIcon className={`size-4 ${data.status === 'running' ? 'animate-spin' : ''}`} /></span>}</div>
    <strong>{def?.label ?? data.module}</strong><small>{def?.appName}</small>
    <Handle type="source" position={Position.Right} isConnectable={isConnectable} />
  </div>;
});

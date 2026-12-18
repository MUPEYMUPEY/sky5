import { useState } from 'react';
import { ReactFlow, Background, Controls, MiniMap, Panel, addEdge, applyNodeChanges, applyEdgeChanges, type ReactFlowInstance, type Edge, type Viewport } from '@xyflow/react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FlowModuleNode, type ModuleNode } from './FlowModuleNode';
import { ModulePickerSheet } from './ModulePickerSheet';
import { moduleById, type ModuleDef } from '../lib/modules';
const nodeTypes = { module: FlowModuleNode };
export function FlowCanvas({ nodes, edges, viewport, onNodes, onEdges, onViewport, onConfigure, disabled }: { nodes:ModuleNode[]; edges:Edge[]; viewport:Viewport; onNodes:(nodes:ModuleNode[])=>void; onEdges:(edges:Edge[])=>void; onViewport:(viewport:Viewport)=>void; onConfigure:(id:string)=>void; disabled:boolean }) {
  const [flow,setFlow] = useState<ReactFlowInstance<ModuleNode,Edge>|null>(null);
  const [picker,setPicker] = useState(false);
  function add(def:ModuleDef, position?:{x:number;y:number}) {
    if (disabled || nodes.length >= 200 || (def.kind === 'trigger' && nodes.some(n => n.data.module.startsWith('trigger.')))) return;
    const last = nodes.at(-1);
    onNodes([...nodes,{ id:crypto.randomUUID(), type:'module', position:position ?? {x:(last?.position.x ?? -260)+260,y:last?.position.y ?? 0}, data:{module:def.id,config:{}} }]);
    setPicker(false);
  }
  return <div className="flex min-h-0 flex-1 relative">{picker && <ModulePickerSheet onClose={()=>setPicker(false)} onPick={add} hasTrigger={nodes.some(n=>n.data.module.startsWith('trigger.'))}/>}<div className="sf-canvas" onDragOver={e=>{e.preventDefault();e.dataTransfer.dropEffect='copy';}} onDrop={e=>{e.preventDefault();const def=moduleById(e.dataTransfer.getData('application/skyflow-module'));if(def && flow)add(def,flow.screenToFlowPosition({x:e.clientX,y:e.clientY}));}}>
   <ReactFlow<ModuleNode,Edge> nodes={nodes} edges={edges} nodeTypes={nodeTypes} onInit={setFlow} defaultViewport={viewport} onMoveEnd={(_,v)=>onViewport(v)} onNodesChange={changes=>{if(!disabled)onNodes(applyNodeChanges(changes,nodes));}} onEdgesChange={changes=>{if(!disabled)onEdges(applyEdgeChanges(changes,edges));}} onConnect={connection=>{if(!disabled)onEdges(addEdge(connection,edges));}} isValidConnection={connection=>{if(connection.source===connection.target)return false;const pending=[connection.target],seen=new Set<string>();while(pending.length){const id=pending.pop();if(!id)continue;if(id===connection.source)return false;if(seen.has(id))continue;seen.add(id);pending.push(...edges.filter(e=>e.source===id).map(e=>e.target));}return !nodes.find(n=>n.id===connection.target)?.data.module.startsWith('trigger.');}} onNodeClick={(_,n)=>{if(!disabled)onConfigure(n.id);}} nodesDraggable={!disabled} nodesConnectable={!disabled} elementsSelectable={!disabled} snapToGrid snapGrid={[20,20]} connectionRadius={30} minZoom={0.2} maxZoom={2} deleteKeyCode={['Backspace','Delete']} defaultEdgeOptions={{type:'smoothstep'}}>
    <Background gap={24} size={1}/><Controls/><MiniMap pannable zoomable nodeColor="var(--primary)"/><Panel position="top-left"><Button disabled={disabled || nodes.length>=200} onClick={()=>setPicker(p=>!p)}><Plus/>Module</Button></Panel>
   </ReactFlow>
  </div></div>;
}

// Pure helpers for the AI scenario generator: validation against known modules + deterministic auto-layout (no graph library).
import type { SfEdge, SfNode } from "@/skyflow/types";

export type DraftNode = { id: string; module: string; config: Record<string, string> };
export type DraftEdge = { source: string; target: string };
export const COL = 280, ROW_Y = 150, BRANCH_GAP = 160;

/** Keeps only known modules, one trigger first, edges between kept nodes; unknown ids are dropped and reported. */
export function sanitizeGraph(nodes: DraftNode[], edges: DraftEdge[], isKnown: (module: string) => boolean) {
  const dropped: string[] = [];
  const seen = new Set<string>();
  let kept = nodes.filter((n) => {
    const ok = isKnown(n.module) && !seen.has(n.id) && /^[\w-]{1,64}$/.test(n.id);
    if (ok) seen.add(n.id); else dropped.push(n.module);
    return ok;
  });
  const triggers = kept.filter((n) => n.module.startsWith("trigger."));
  let trigger = triggers[0];
  kept = kept.filter((n) => !n.module.startsWith("trigger.") || n === trigger);
  if (!trigger) { trigger = { id: "trigger", module: "trigger.manual", config: {} }; kept.unshift(trigger); }
  else kept = [trigger, ...kept.filter((n) => n !== trigger)];
  const ids = new Set(kept.map((n) => n.id));
  const keys = new Set<string>();
  let es = edges.filter((e) => ids.has(e.source) && ids.has(e.target) && e.source !== e.target && e.target !== trigger.id && !keys.has(`${e.source}>${e.target}`) && keys.add(`${e.source}>${e.target}`));
  // Orphan nodes (no incoming edge) get chained after the previous node so the flow stays connected.
  kept.forEach((n, i) => { const prev = kept[i - 1]; if (i > 0 && prev && !es.some((e) => e.target === n.id)) es = [...es, { source: prev.id, target: n.id }]; });
  return { nodes: kept, edges: es, dropped };
}

/** Column = longest path depth from the trigger (x = depth*280); siblings in a column spread around y=150 (2 branches → 80/240). */
export function layoutGraph(nodes: DraftNode[], edges: DraftEdge[]): { nodes: SfNode[]; edges: SfEdge[] } {
  const depth = new Map<string, number>(nodes.map((n) => [n.id, 0]));
  for (let pass = 0; pass < nodes.length; pass++) {
    let changed = false;
    for (const e of edges) { const d = (depth.get(e.source) ?? 0) + 1; if (d > (depth.get(e.target) ?? 0) && d < nodes.length) { depth.set(e.target, d); changed = true; } }
    if (!changed) break;
  }
  const cols = new Map<number, DraftNode[]>();
  for (const n of nodes) { const d = depth.get(n.id) ?? 0; cols.set(d, [...(cols.get(d) ?? []), n]); }
  const pos = new Map<string, { x: number; y: number }>();
  for (const [d, list] of cols) {
    list.forEach((n, i) => {
      const y = list.length === 1 ? ROW_Y : list.length === 2 ? (i === 0 ? 80 : 240) : ROW_Y + (i - (list.length - 1) / 2) * BRANCH_GAP;
      pos.set(n.id, { x: d * COL, y });
    });
  }
  return {
    nodes: nodes.map((n) => ({ id: n.id, type: "module", position: pos.get(n.id) ?? { x: 0, y: ROW_Y }, data: { module: n.module, config: n.config } })),
    edges: edges.map((e) => ({ id: `e-${e.source}-${e.target}`.slice(0, 140), source: e.source, target: e.target })),
  };
}

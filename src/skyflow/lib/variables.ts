import { moduleById } from "./modules";
type N = { id: string; data: { module: string; config: Record<string, string> } };
type E = { source: string; target: string };
export type VarGroup = { nodeId: string; label: string; vars: string[] };

export function nodeOutputs(n: N): string[] {
  if (n.data.module === "ia.extract") return [...(n.data.config["fields_schema"] ?? "").split("\n").map(l => l.split(":")[0]?.trim().replace(/[^\w-]/g, "_") ?? "").filter(Boolean), "data"];
  if (n.data.module === "logic.set") return (n.data.config["pairs"] ?? "").split("\n").map(l => l.split("=")[0]?.trim() ?? "").filter(Boolean);
  if (n.data.module === "trigger.webhook") return ["body", "body.text", "body.id", "now"];
  return (moduleById(n.data.module)?.outputs ?? []).filter(o => !o.startsWith("("));
}

/** Variables offered for a node: outputs of every node upstream of it in the graph. */
export function upstreamVars(nodeId: string, nodes: N[], edges: E[]): VarGroup[] {
  const seen = new Set<string>(), order: string[] = [], pending = [nodeId];
  while (pending.length) {
    const id = pending.shift() as string;
    for (const e of edges) if (e.target === id && !seen.has(e.source)) { seen.add(e.source); order.push(e.source); pending.push(e.source); }
  }
  return order.reverse().flatMap((id) => {
    const n = nodes.find((x) => x.id === id);
    if (!n) return [];
    const def = moduleById(n.data.module);
    const trigger = n.data.module.startsWith("trigger.");
    const base = trigger ? "trigger" : id;
    const outs = nodeOutputs(n);
    return [{ nodeId: id, label: def?.label ?? n.data.module, vars: outs.map((o) => `{{${base}.${o}}}`) }];
  });
}

import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { LoaderCircle } from "lucide-react";
import { getPipelineMetrics } from "@/maillyticket/lib/tickets.functions";
import { STATUS_LABELS, type TicketStatus } from "@/maillyticket/lib/ticket-types";
import { configuredColumns } from "@/maillyticket/lib/ticket-workflow";
import { useWorkspace } from "./workspace-provider";

function duration(seconds: number | null) {
  if (seconds === null) return "—";
  if (seconds < 3600) return `${Math.max(1, Math.round(seconds / 60))} min`;
  if (seconds < 86400) return `${(seconds / 3600).toFixed(1)} h`;
  return `${(seconds / 86400).toFixed(1)} j`;
}

export function MetricsPanel({ pipelineId }: { pipelineId?: string | null }) {
  const { data } = useWorkspace();
  const fetchMetrics = useServerFn(getPipelineMetrics);
  const query = useQuery({ queryKey: ["workspace", "metrics"], queryFn: () => fetchMetrics() });
  if (query.isPending) return <p className="flex items-center gap-2 text-sm text-muted-foreground"><LoaderCircle className="size-4 animate-spin" />Chargement des indicateurs…</p>;
  if (query.isError) return <p className="text-sm text-muted-foreground">Indicateurs indisponibles</p>;
  const metrics = pipelineId ? query.data.pipelines[pipelineId] : query.data.global;
  if (!metrics) return <p className="text-sm text-muted-foreground">Aucun ticket pour ce pipeline</p>;
  const pipeline = data.pipelines.find((item) => item.id === pipelineId);
  const names = new Map<string, string>(configuredColumns(pipeline?.custom_columns).map((column) => [column.id, column.name]));
  for (const p of data.pipelines) for (const column of configuredColumns(p.custom_columns)) if (!names.has(column.id)) names.set(column.id, column.name);
  const label = (id: string) => STATUS_LABELS[id as TicketStatus] ?? names.get(id) ?? id;
  const cards = [
    { label: "Volume total", value: String(metrics.total) },
    { label: "Taux de résolution", value: `${Math.round(metrics.resolutionRate)} %` },
    { label: "1ère réponse (moy.)", value: duration(metrics.firstResponseSeconds) },
    { label: "Résolution (moy.)", value: duration(metrics.resolutionSeconds) },
  ];
  const volumes = Object.entries(metrics.volumes).sort((a, b) => b[1] - a[1]);
  return <section className="space-y-4">
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{cards.map((card) => <article key={card.label} className="rounded-2xl border bg-card p-4"><p className="text-xs font-semibold text-muted-foreground">{card.label}</p><p className="mt-1 text-2xl font-black">{card.value}</p></article>)}</div>
    <div className="rounded-2xl border bg-card p-4"><h3 className="mb-3 text-sm font-bold">Répartition par colonne</h3>
      {volumes.length ? <ul className="space-y-2">{volumes.map(([id, count]) => <li key={id} className="text-xs"><div className="mb-1 flex justify-between gap-2"><span className="min-w-0 truncate font-medium">{label(id)}</span><span className="shrink-0 font-bold">{count}</span></div><div className="h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-primary" style={{ width: `${metrics.total ? (count / metrics.total) * 100 : 0}%` }} /></div></li>)}</ul> : <p className="text-xs text-muted-foreground">Aucun ticket</p>}
    </div>
  </section>;
}

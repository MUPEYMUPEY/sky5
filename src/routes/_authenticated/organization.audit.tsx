import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { OrganizationFrame, OrganizationError } from "@/components/organization/OrganizationFrame";
import { organizationAuditQuery } from "@/lib/organization.queries";
import { applications } from "@/lib/laboratory";
import { importedRouteHead } from "@/lib/imported-route-head";

const searchSchema = z.object({ organizationId: z.string().optional(), app: z.string().optional(), action: z.string().optional(), userId: z.string().optional(), page: z.number().int().default(1).catch(1) });
function auditInput(search: z.infer<typeof searchSchema>) {
  const action = search.action === "create" || search.action === "update" || search.action === "delete" ? search.action : undefined;
  return { ...search, action, page: Math.min(10000, Math.max(1, search.page)) };
}
export const Route = createFileRoute("/_authenticated/organization/audit")({
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => auditInput(search),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(organizationAuditQuery(deps)),
  head: () => importedRouteHead({ meta: [{ title: "Journal d’Audit — Sky" }, { name: "description", content: "Consultez les actions enregistrées pour votre organisation." }] }, "Journal d’Audit"),
  pendingComponent: () => <OrganizationFrame title="Journal d’Audit"><p>Chargement du journal…</p></OrganizationFrame>,
  errorComponent: OrganizationError,
  notFoundComponent: () => <OrganizationFrame title="Journal introuvable"><p>Ce journal n’est pas accessible.</p></OrganizationFrame>,
  component: AuditPage,
});
function AuditPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const input = auditInput(search);
  const { data } = useSuspenseQuery(organizationAuditQuery(input));
  return <OrganizationFrame title="Journal d’Audit">
    <h2 className="text-xl font-semibold">{data.organization.name}</h2>
    <p role="status" className="rounded-xl border p-4">Ce journal affiche les entrées existantes. Son intégrité et la capture des actions de toutes les applications ne sont pas encore garanties.</p>
    <form className="grid gap-4 rounded-xl border p-5 sm:grid-cols-3" onSubmit={e => { e.preventDefault(); const form = new FormData(e.currentTarget); navigate({ search: { organizationId: search.organizationId, app: String(form.get("app") || "") || undefined, action: String(form.get("action") || "") || undefined, userId: String(form.get("userId") || "") || undefined, page: 1 } }); }}>
      <label>Application<select name="app" defaultValue={search.app ?? ""} className="mt-2 block w-full rounded border bg-background p-2"><option value="">Toutes</option><option value="organization">Organisation</option>{applications.map(app => <option key={app.key} value={app.key}>{app.name}</option>)}</select></label>
      <label>Action<select name="action" defaultValue={input.action ?? ""} className="mt-2 block w-full rounded border bg-background p-2"><option value="">Toutes</option><option value="create">Création</option><option value="update">Modification</option><option value="delete">Suppression</option></select></label>
      <label>Identifiant du collaborateur<input name="userId" defaultValue={search.userId ?? ""} placeholder="Identifiant utilisateur" className="mt-2 block w-full rounded border bg-background p-2" /></label><Button>Filtrer</Button><Button type="button" variant="outline" onClick={() => navigate({ search: { organizationId: search.organizationId, page: 1 } })}>Réinitialiser</Button>
    </form>
    <p>{data.count} entrée(s) enregistrée(s)</p>{data.entries.length === 0 && <p className="rounded-xl border p-6">Aucune action pour ces filtres.</p>}
    <ol className="space-y-3">{data.entries.map(entry => <li key={entry.id} className="space-y-2 rounded-xl border p-5"><div className="flex flex-wrap justify-between gap-2"><strong>{entry.entity_title ?? entry.entity_type} — {entry.action}</strong><time dateTime={entry.created_at}>{new Date(entry.created_at).toLocaleString("fr-FR")}</time></div><p className="text-sm break-all">{entry.user_name ?? entry.user_email ?? entry.user_id ?? "Auteur non renseigné"} · {entry.app}</p><p className="text-sm break-all">{entry.entity_type} · {entry.entity_id ?? "Sans référence"}</p></li>)}</ol>
    <nav aria-label="Pagination du journal" className="flex items-center gap-4"><Button variant="outline" disabled={input.page <= 1} onClick={() => navigate({ search: prev => ({ ...prev, page: input.page - 1 }) })}>Précédent</Button><span>Page {input.page}</span><Button variant="outline" disabled={input.page * 50 >= (data.count ?? 0) || input.page >= 10000} onClick={() => navigate({ search: prev => ({ ...prev, page: input.page + 1 }) })}>Suivant</Button></nav>
  </OrganizationFrame>;
}

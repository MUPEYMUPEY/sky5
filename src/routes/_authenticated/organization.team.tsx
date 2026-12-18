import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { OrganizationFrame, OrganizationError } from "@/components/organization/OrganizationFrame";
import { PermissionsEditor } from "@/components/organization/PermissionsEditor";
import { organizationQuery } from "@/lib/organization.queries";
import { inviteOrganizationEmployee, updateOrganizationMember, revokeOrganizationInvitation, acceptOrganizationInvitation } from "@/lib/organization.functions";
import { permissionsSchema, type Permissions } from "@/lib/organization-permissions";
import { importedRouteHead } from "@/lib/imported-route-head";

export const Route = createFileRoute("/_authenticated/organization/team")({
  validateSearch: z.object({ organizationId: z.string().optional() }),
  loaderDeps: ({ search }) => ({ organizationId: search.organizationId }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(organizationQuery(deps.organizationId)),
  head: () => importedRouteHead({ meta: [{ title: "Mon Équipe & Accès — Sky" }, { name: "description", content: "Consultez votre équipe et préparez les permissions par application." }] }, "Organisation"),
  pendingComponent: () => <OrganizationFrame title="Mon Équipe & Accès"><p>Chargement de l’équipe…</p></OrganizationFrame>,
  errorComponent: OrganizationError,
  notFoundComponent: () => <OrganizationFrame title="Organisation introuvable"><p>Cette organisation n’est pas accessible.</p></OrganizationFrame>,
  component: TeamPage,
});

function TeamPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data } = useSuspenseQuery(organizationQuery(search.organizationId));
  const cache = useQueryClient();
  const [email, setEmail] = useState("");
  const [permissions, setPermissions] = useState<Permissions>({});
  const [token, setToken] = useState("");
  const [invitationToken, setInvitationToken] = useState("");
  const refresh = async () => { await cache.invalidateQueries({ queryKey: ["organization"] }); await cache.invalidateQueries({ queryKey: ["organization-audit"] }); };
  const onError = (error: Error) => toast.error(error.message);
  const invite = useMutation({ mutationFn: useServerFn(inviteOrganizationEmployee), onSuccess: async result => { if (result && typeof result === "object" && "token" in result && typeof result.token === "string") setInvitationToken(result.token); setEmail(""); await refresh(); }, onError });
  const update = useMutation({ mutationFn: useServerFn(updateOrganizationMember), onSuccess: refresh, onError });
  const revoke = useMutation({ mutationFn: useServerFn(revokeOrganizationInvitation), onSuccess: refresh, onError });
  const accept = useMutation({ mutationFn: useServerFn(acceptOrganizationInvitation), onSuccess: async () => { setToken(""); toast.success("Invitation acceptée"); await refresh(); }, onError });
  const disabled = !data.ready || !data.isOwner;
  return <OrganizationFrame title="Mon Équipe & Accès">
    <label className="block space-y-2">Organisation<select className="block w-full rounded-lg border bg-background p-3" value={data.organization.id} onChange={e => navigate({ search: { organizationId: e.target.value } })}>{data.organizations.map(org => <option key={org.id} value={org.id}>{org.name}</option>)}</select></label>
    {!data.ready && <p role="status" className="rounded-xl border p-4">Consultation disponible. Invitations et modifications suspendues : le SQL déployé doit encore être corrigé et vérifié. Les permissions ne sont pas encore appliquées à toutes les applications.</p>}
    {!data.isOwner && <p>Seul le propriétaire peut gérer les accès et consulter le journal complet.</p>}
    <section className="space-y-4"><h2 className="text-xl font-semibold">Collaborateurs ({data.members.length})</h2>{data.members.length === 0 && <p>Aucun collaborateur visible.</p>}{data.members.map(member => <MemberCard key={member.id} member={member} ownerId={data.organization.owner_user_id} disabled={disabled || update.isPending} onSave={(value, status) => update.mutate({ data: { organizationId: data.organization.id, memberId: member.id, permissions: value, status } })} />)}</section>
    {data.isOwner && <section className="space-y-4 rounded-xl border p-5"><h2 className="text-xl font-semibold">Inviter un employé</h2><form className="space-y-4" onSubmit={e => { e.preventDefault(); invite.mutate({ data: { organizationId: data.organization.id, email, permissions } }); }}><label className="block">Adresse e-mail<input type="email" required maxLength={254} value={email} onChange={e => setEmail(e.target.value)} className="mt-2 block w-full rounded border bg-background p-3" /></label><PermissionsEditor value={permissions} onChange={setPermissions} /><Button disabled={disabled || invite.isPending}>Créer l’invitation</Button></form>{invitationToken && <label className="block">Code d’invitation à transmettre en privé<input readOnly value={invitationToken} className="block w-full rounded border bg-background p-2" /></label>}
    <h3 className="font-semibold">Invitations récentes</h3>{data.invitations.length === 0 && <p>Aucune invitation.</p>}{data.invitations.map(item => <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 border-t pt-3"><div><p>{item.email} — {item.status}</p><p className="text-sm text-muted-foreground">Expiration : {new Date(item.expires_at).toLocaleString("fr-FR")}</p></div><Button variant="outline" disabled={disabled || revoke.isPending || item.status !== "pending"} onClick={() => revoke.mutate({ data: { organizationId: data.organization.id, invitationId: item.id } })}>Révoquer</Button></div>)}</section>}
    <section className="space-y-3 rounded-xl border p-5"><h2 className="text-xl font-semibold">Rejoindre une organisation</h2><p>Votre organisation personnelle et ses données sont conservées.</p><form className="space-y-3" onSubmit={e => { e.preventDefault(); accept.mutate({ data: { token: token.trim() } }); }}><label className="block">Code d’invitation<input autoComplete="off" value={token} onChange={e => setToken(e.target.value)} className="mt-2 block w-full rounded border bg-background p-3" /></label><Button disabled={!data.ready || accept.isPending}>Accepter l’invitation</Button></form></section>
  </OrganizationFrame>;
}

function MemberCard({ member, ownerId, disabled, onSave }: { member: { id: string; user_id: string; role: string; status: string; permissions: unknown }; ownerId: string; disabled: boolean; onSave: (permissions: Permissions, status: "active" | "suspended") => void }) {
  const parsed = permissionsSchema.safeParse(member.permissions);
  const [permissions, setPermissions] = useState<Permissions>(parsed.success ? parsed.data : {});
  const [status, setStatus] = useState<"active" | "suspended">(member.status === "active" ? "active" : "suspended");
  const owner = member.user_id === ownerId;
  return <article className="space-y-3 rounded-xl border p-5"><p className="break-all font-medium">{owner ? "Propriétaire" : "Collaborateur"} — {member.user_id}</p><p className="text-sm">Statut enregistré : {member.status}</p>{!owner && <details><summary className="cursor-pointer">Permissions par application</summary><div className="mt-3 space-y-3"><PermissionsEditor value={permissions} onChange={setPermissions} disabled={disabled} /><label className="block">Statut<select disabled={disabled} value={status} onChange={e => setStatus(e.target.value === "active" ? "active" : "suspended")} className="ml-3 rounded border bg-background p-2"><option value="active">Actif</option><option value="suspended">Suspendu</option></select></label><Button disabled={disabled} onClick={() => onSave(permissions, status)}>Enregistrer les accès</Button></div></details>}</article>;
}

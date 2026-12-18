import type { SupabaseClient } from "@supabase/supabase-js";
// Explicit .ts path: the imported application's historical types are deliberately retained elsewhere.
import type { Database } from "../integrations/supabase/types.ts";
import { mayManageOrganization, organizationWritesReady } from "./organization-permissions";

export type OrganizationClient = SupabaseClient<Database>;
export async function organizationContext(db: OrganizationClient, userId: string, requested?: string) {
  const { data, error } = await db.from("organizations").select("id,name,owner_user_id").order("created_at").limit(100);
  if (error) { console.error("Organization read failed", error.code); throw new Error("Accès à l’organisation indisponible. Le correctif SQL doit être appliqué."); }
  const organizations = data ?? [];
  const organization = requested ? organizations.find(o => o.id === requested) : organizations.find(o => o.owner_user_id === userId) ?? organizations[0];
  if (!organization) throw new Error("Aucune organisation accessible. Vérifiez la création de votre organisation dans Supabase.");
  const { data: member, error: memberError } = await db.from("organization_members")
    .select("id,user_id,role,status,permissions").eq("organization_id", organization.id).eq("user_id", userId).maybeSingle();
  if (memberError) throw new Error("Impossible de vérifier votre adhésion.");
  const isOwner = mayManageOrganization(organization.owner_user_id, userId);
  if (!isOwner && member?.status !== "active") throw new Error("Accès à cette organisation refusé.");
  return { organizations, organization, member, isOwner, userId };
}
export function requireOrganizationOwner(context: { isOwner: boolean }) {
  if (!context.isOwner) throw new Error("Seul le propriétaire peut gérer l’équipe et consulter le journal complet.");
}
// No admin client is used. All operations keep the authenticated caller and RLS.
export async function callOrganizationRpc(db: OrganizationClient, name: string, args: Record<string, unknown>) {
  if (name !== "organization_backend_version") {
    const version = await callOrganizationRpc(db, "organization_backend_version", {});
    if (!organizationWritesReady(version)) throw new Error("Gestion des accès suspendue : le correctif de sécurité SQL doit être vérifié avant activation.");
  }
  // These RPCs are supplied in ORGANISATIONS_ETAPE_1_CORRECTIF.sql; generated types update only after deployment.
  const { data, error } = await (db as unknown as { rpc: (name: string, args: Record<string, unknown>) => Promise<{ data: unknown; error: { code: string } | null }> }).rpc(name, args);
  if (error) { console.error("Organization operation failed", name, error.code); throw new Error("Opération refusée ou correctif SQL non appliqué. Vérifiez vos droits et le déploiement."); }
  return data;
}

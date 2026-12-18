import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../integrations/supabase/types.ts";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { organizationWritesReady, organizationIdSchema, updateMemberSchema, inviteSchema, revokeInvitationSchema, acceptInvitationSchema, auditSearchSchema } from "./organization-permissions";

export const getOrganization = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => organizationIdSchema.parse(data))
  .handler(async ({ data, context }) => {
    const { organizationContext, callOrganizationRpc } = await import("./organization.server");
    const db = context.supabase as unknown as SupabaseClient<Database>;
    const current = await organizationContext(db, context.userId, data.organizationId);
    const [members, invitations] = await Promise.all([
      db.from("organization_members").select("id,user_id,role,status,permissions").eq("organization_id", current.organization.id).order("created_at").limit(1000),
      current.isOwner ? db.from("organization_invitations").select("id,email,status,expires_at,permissions").eq("organization_id", current.organization.id).order("created_at", { ascending: false }).limit(100) : Promise.resolve({ data: [], error: null }),
    ]);
    if (members.error || invitations.error) throw new Error("Impossible de charger l’équipe.");
    let ready = false;
    try { ready = organizationWritesReady(await callOrganizationRpc(db, "organization_backend_version", {})); } catch { /* Never enable writes on uncertain SQL. */ }
    return { ...current, members: members.data ?? [], invitations: invitations.data ?? [], ready };
  });

export const updateOrganizationMember = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => updateMemberSchema.parse(data))
  .handler(async ({ data, context }) => {
    const { organizationContext, requireOrganizationOwner, callOrganizationRpc } = await import("./organization.server");
    const db = context.supabase as unknown as SupabaseClient<Database>;
    requireOrganizationOwner(await organizationContext(db, context.userId, data.organizationId));
    await callOrganizationRpc(db, "organization_update_member", { p_org_id: data.organizationId, p_member_id: data.memberId, p_permissions: data.permissions, p_status: data.status });
    return { success: true };
  });
export const inviteOrganizationEmployee = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => inviteSchema.parse(data))
  .handler(async ({ data, context }) => {
    const { organizationContext, requireOrganizationOwner, callOrganizationRpc } = await import("./organization.server");
    const db = context.supabase as unknown as SupabaseClient<Database>;
    requireOrganizationOwner(await organizationContext(db, context.userId, data.organizationId));
    const result = await callOrganizationRpc(db, "organization_invite", { p_org_id: data.organizationId, p_email: data.email, p_permissions: data.permissions });
    if (!result || typeof result !== "object" || !("token" in result) || typeof result.token !== "string") throw new Error("Invitation indisponible.");
    return { token: result.token };
  });
export const revokeOrganizationInvitation = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => revokeInvitationSchema.parse(data))
  .handler(async ({ data, context }) => {
    const { organizationContext, requireOrganizationOwner, callOrganizationRpc } = await import("./organization.server");
    const db = context.supabase as unknown as SupabaseClient<Database>;
    requireOrganizationOwner(await organizationContext(db, context.userId, data.organizationId));
    await callOrganizationRpc(db, "organization_revoke_invitation", { p_org_id: data.organizationId, p_invitation_id: data.invitationId });
    return { success: true };
  });
export const acceptOrganizationInvitation = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => acceptInvitationSchema.parse(data))
  .handler(async ({ data, context }) => {
    const { callOrganizationRpc } = await import("./organization.server");
    await callOrganizationRpc(context.supabase as unknown as SupabaseClient<Database>, "organization_accept_invitation", { p_token: data.token });
    return { success: true };
  });
export const getOrganizationAudit = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => auditSearchSchema.parse(data))
  .handler(async ({ data, context }) => {
    const { organizationContext, requireOrganizationOwner } = await import("./organization.server");
    const db = context.supabase as unknown as SupabaseClient<Database>;
    const current = await organizationContext(db, context.userId, data.organizationId);
    requireOrganizationOwner(current);
    let query = db.from("organization_audit_logs").select("id,app,action,entity_type,entity_id,entity_title,user_id,user_email,user_name,created_at,details", { count: "exact" }).eq("organization_id", current.organization.id);
    if (data.app) query = query.eq("app", data.app);
    if (data.action) query = query.eq("action", data.action);
    if (data.userId) query = query.eq("user_id", data.userId);
    const { data: entries, error, count } = await query.order("created_at", { ascending: false }).order("id", { ascending: false }).range((data.page - 1) * 50, data.page * 50 - 1);
    if (error) throw new Error("Impossible de consulter le journal.");
    return { organization: current.organization, entries: entries ?? [], count: count ?? 0 };
  });

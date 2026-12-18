import type { OrganizationClient } from "./organization.server";
import { organizationContext } from "./organization.server";
import { requireSkyAccess, requireSkyWrite, type SkyCommand } from "./skytask-permissions";
import type { Task, TaskList, Note, Settings } from "./sky";

// Keep the caller's RLS client. The imported generated types predate organization_id.
export async function skyPermission(db: OrganizationClient, organizationId: string, action: "read" | "write") {
  const { data, error } = await (db as unknown as { rpc: (name: string, args: Record<string, unknown>) => Promise<{ data: unknown; error: unknown }> }).rpc("has_org_permission", { p_org_id: organizationId, p_app: "skytask", p_action: action });
  if (error) throw new Error("Impossible de vérifier les permissions SkyTask.");
  return data === true;
}
export async function skyAuditReady(db: OrganizationClient) {
  const { data, error } = await (db as unknown as { rpc: (name: string) => Promise<{ data: unknown; error: unknown }> }).rpc("skytask_audit_ready");
  return !error && data === true;
}
export async function readSky(db: OrganizationClient, userId: string, organizationId: string) {
  await organizationContext(db, userId, organizationId);
  const allowed = await skyPermission(db, organizationId, "read");
  const { data: settings, error: settingsError } = await db.from("skytask_user_settings").select("*").eq("user_id", userId).maybeSingle();
  if (settingsError) throw new Error("Impossible de charger vos réglages personnels.");
  if (!allowed) return { tasks: [] as Task[], lists: [] as TaskList[], notes: [] as Note[], settings: settings as Settings | null, auditReady: false };
  const [t, l, n, ready] = await Promise.all([
    db.from("skytask_tasks").select("*").eq("organization_id", organizationId).order("created_at", { ascending: false }),
    db.from("skytask_lists").select("*").eq("organization_id", organizationId).order("created_at"),
    db.from("skytask_notes").select("*").eq("organization_id", organizationId).order("pinned", { ascending: false }).order("updated_at", { ascending: false }),
    skyAuditReady(db),
  ]);
  if (t.error || l.error || n.error) throw new Error("Impossible de charger les données SkyTask de cette organisation.");
  return { tasks: (t.data ?? []) as Task[], lists: (l.data ?? []) as TaskList[], notes: (n.data ?? []) as Note[], settings: settings as Settings | null, auditReady: ready };
}
export async function writeSky(db: OrganizationClient, userId: string, command: SkyCommand) {
  await organizationContext(db, userId, command.organizationId);
  requireSkyAccess(await skyPermission(db, command.organizationId, "read"));
  requireSkyWrite(await skyPermission(db, command.organizationId, "write"), await skyAuditReady(db));
  const table = command.entity === "task" ? "skytask_tasks" : command.entity === "list" ? "skytask_lists" : "skytask_notes";
  if (command.action === "create" && command.entity === "task" && command.listId) {
    const { data, error } = await db.from("skytask_lists").select("id").eq("id", command.listId).eq("organization_id", command.organizationId).maybeSingle();
    if (error || !data) throw new Error("Cette liste n’appartient pas à l’organisation active.");
  }
  const scope = { user_id: userId, organization_id: command.organizationId };
  let result;
  if (command.action === "create") {
    const values = command.entity === "task" ? { ...scope, title: command.title, priority: command.priority ?? "medium", list_id: command.listId ?? null, due_at: command.dueAt ?? null }
      : command.entity === "list" ? { ...scope, name: command.title } : { ...scope, title: command.title, content: "" };
    result = await db.from(table).insert(values as never).select("id").single();
  } else if (command.action === "delete") {
    result = await db.from(table).delete().eq("id", command.id).eq("organization_id", command.organizationId).select("id").single();
  } else {
    const values = command.entity === "task" ? { status: command.status, completed_at: command.status === "done" ? new Date().toISOString() : null }
      : { title: command.title, content: command.content, pinned: command.pinned, updated_at: new Date().toISOString() };
    if (command.entity === "task" && !command.status) throw new Error("Étape manquante.");
    result = await db.from(table).update(values as never).eq("id", command.id).eq("organization_id", command.organizationId).select("id").single();
  }
  if (result.error || !result.data) throw new Error("Enregistrement refusé. Vérifiez les permissions et réessayez.");
  // SQL captures the actual action atomically; never submit a client-described audit entry.
  return { id: result.data.id };
}

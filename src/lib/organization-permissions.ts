import { z } from "zod";

export const permissionLevel = z.enum(["none", "read", "write"]);
export const permissionsSchema = z.record(z.string().regex(/^[a-z][a-z0-9_-]{0,63}$/), permissionLevel);
export const organizationIdSchema = z.object({ organizationId: z.uuid().optional() });
export const updateMemberSchema = z.object({
  organizationId: z.uuid(), memberId: z.uuid(), permissions: permissionsSchema,
  status: z.enum(["active", "suspended"]),
});
export const inviteSchema = z.object({ organizationId: z.uuid(), email: z.email().max(254), permissions: permissionsSchema });
export const revokeInvitationSchema = z.object({ organizationId: z.uuid(), invitationId: z.uuid() });
export const acceptInvitationSchema = z.object({ token: z.string().regex(/^[a-f0-9]{64}$/) });
export const auditSearchSchema = z.object({
  organizationId: z.uuid().optional(), app: z.string().max(64).optional(),
  action: z.enum(["create", "update", "delete"]).optional(), userId: z.uuid().optional(),
  page: z.number().int().min(1).max(10000).default(1),
});
export type Permissions = z.infer<typeof permissionsSchema>;
export type Membership = { role: string; status: string; permissions: unknown };

// Version 1 is deployed but does not satisfy the invitation/audit security contract.
// Version 2 must only be published after the corrective SQL has been verified.
export function organizationWritesReady(version: unknown): boolean {
  return version === 2;
}

// Owner status is supplied by a verified organization owner relation, not a client role.
export function permissionFor(member: Membership | null | undefined, app: string, isOwner = false): "none" | "read" | "write" {
  if (!member || member.status !== "active") return "none";
  if (isOwner) return "write";
  const parsed = permissionsSchema.safeParse(member.permissions);
  return parsed.success ? parsed.data[app] ?? "none" : "none";
}
export function mayManageOrganization(ownerUserId: string, userId: string): boolean {
  return ownerUserId === userId;
}

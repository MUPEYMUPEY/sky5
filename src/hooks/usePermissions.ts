import { useSuspenseQuery } from "@tanstack/react-query";
import { organizationQuery } from "@/lib/organization.queries";
import { permissionFor } from "@/lib/organization-permissions";
// Presentation only. Never substitutes for SQL and server checks on business operations.
export function usePermissions(organizationId?: string) {
  const { data } = useSuspenseQuery(organizationQuery(organizationId));
  const level = (app: string) => permissionFor(data.member, app, data.isOwner);
  return { currentOrganization: data.organization, isOwner: data.isOwner,
    canAccess: (app: string) => level(app) !== "none",
    canWrite: (app: string) => level(app) === "write",
    isReadOnly: (app: string) => level(app) === "read" };
}

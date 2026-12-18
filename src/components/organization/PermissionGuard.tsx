import type { ReactNode } from "react";
import { usePermissions } from "@/hooks/usePermissions";
export function PermissionGuard({ app, action = "read", organizationId, children, fallback = null }: {
  app: string; action?: "read" | "write"; organizationId?: string; children: ReactNode; fallback?: ReactNode;
}) {
  const permissions = usePermissions(organizationId);
  return (action === "write" ? permissions.canWrite(app) : permissions.canAccess(app)) ? children : fallback;
}

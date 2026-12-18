import { queryOptions } from "@tanstack/react-query";
import { getOrganization, getOrganizationAudit } from "./organization.functions";
import type { z } from "zod";
import type { auditSearchSchema } from "./organization-permissions";
export const organizationQuery = (organizationId?: string) => queryOptions({
  queryKey: ["organization", organizationId ?? null],
  queryFn: () => getOrganization({ data: { organizationId } }), staleTime: 0,
});
export const organizationAuditQuery = (search: z.input<typeof auditSearchSchema>) => queryOptions({
  queryKey: ["organization-audit", search], queryFn: () => getOrganizationAudit({ data: search }), staleTime: 0,
});

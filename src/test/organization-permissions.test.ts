import { describe, expect, it, vi } from "vitest";
import { callOrganizationRpc, type OrganizationClient } from "@/lib/organization.server";
import { organizationWritesReady, permissionFor, mayManageOrganization } from "@/lib/organization-permissions";

describe("Organisation — protections", () => {
  it("bloque la mutation serveur avant tout appel à une invitation sur la version 1", async () => {
    const rpc = vi.fn().mockResolvedValue({ data: 1, error: null });
    const db = { rpc } as unknown as OrganizationClient;
    await expect(callOrganizationRpc(db, "organization_invite", {})).rejects.toThrow("Gestion des accès suspendue");
    expect(rpc).toHaveBeenCalledTimes(1);
    expect(rpc).toHaveBeenCalledWith("organization_backend_version", {});
  });
  it("refuse les écritures avec le SQL version 1 ou une version inconnue", () => {
    for (const version of [1, null, undefined, "2", 3]) expect(organizationWritesReady(version)).toBe(false);
    expect(organizationWritesReady(2)).toBe(true);
  });
  it("réserve la gestion au propriétaire réel", () => {
    expect(mayManageOrganization("owner", "employee")).toBe(false);
    expect(mayManageOrganization("owner", "owner")).toBe(true);
  });
  it("refuse une application sans permission", () => {
    expect(permissionFor({ role: "member", status: "active", permissions: {} }, "skyvente")).toBe("none");
  });
  it("conserve la lecture seule et bloque un membre suspendu", () => {
    expect(permissionFor({ role: "member", status: "active", permissions: { skyvente: "read" } }, "skyvente")).toBe("read");
    expect(permissionFor({ role: "member", status: "suspended", permissions: { skyvente: "write" } }, "skyvente")).toBe("none");
  });
});
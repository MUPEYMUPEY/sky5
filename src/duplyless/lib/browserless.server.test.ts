import { describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { duplylessBrowserlessConfig } from "./browserless.server";

function client(data: unknown, error: unknown = null) {
  const eq = vi.fn().mockReturnValue({ maybeSingle: async () => ({ data, error }) });
  const from = vi.fn().mockReturnValue({ select: () => ({ eq }) });
  return { db: { from } as unknown as SupabaseClient<any>, from, eq };
}

describe("DUPLYLESS Browserless connection", () => {
  it("uses the signed-in user's Lab connection before project secrets", async () => {
    const { db, from, eq } = client({ api_key: "lab-token", endpoint: "https://production-sfo.browserless.io/chromium/bql" });
    await expect(duplylessBrowserlessConfig(db, "owner", { apiKey: "fallback-token" })).resolves.toEqual({
      apiKey: "lab-token", endpoint: "https://production-sfo.browserless.io/chromium",
    });
    expect(from).toHaveBeenCalledWith("browserless_connections");
    expect(eq).toHaveBeenCalledWith("user_id", "owner");
  });
  it("falls back to project secrets only when the Lab token is absent", async () => {
    await expect(duplylessBrowserlessConfig(client(null).db, "owner", { apiKey: " fallback-token " })).resolves.toEqual({
      apiKey: "fallback-token", endpoint: "https://production-sfo.browserless.io",
    });
  });
  it("directs users to Lab settings when neither connection exists", async () => {
    await expect(duplylessBrowserlessConfig(client(null).db, "owner", {})).rejects.toThrow("paramètres du Laboratoire");
  });
  it("does not hide database errors by falling back", async () => {
    await expect(duplylessBrowserlessConfig(client(null, { message: "Read failed" }).db, "owner", { apiKey: "fallback" })).rejects.toThrow("Read failed");
  });
  it("keeps regional REST endpoints and removes BQL query parameters", async () => {
    await expect(duplylessBrowserlessConfig(client({ api_key: "lab", endpoint: "https://production-lon.browserless.io/chromium/bql?token=old" }).db, "owner", {})).resolves.toEqual({
      apiKey: "lab", endpoint: "https://production-lon.browserless.io/chromium",
    });
  });
});
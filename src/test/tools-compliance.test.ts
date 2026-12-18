import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { webcrypto } from "node:crypto";
import { z } from "zod";

const mocks = vi.hoisted(() => ({
  rpc: vi.fn(),
  insert: vi.fn(),
  googleFetch: vi.fn(),
  gmailFetch: vi.fn(),
}));
vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: { rpc: mocks.rpc, from: () => ({ insert: mocks.insert }) },
}));
vi.mock("@/lib/google.server", () => ({
  googleFetch: mocks.googleFetch,
  encodeRawEmail: () => "test-email",
}));
vi.mock("@/lib/gmail.server", () => ({
  gmailFetch: mocks.gmailFetch,
  extractMessageFields: (value: unknown) => value,
}));

import { buildAllTools } from "@/lib/google-tools.server";
import {
  canonicalInput,
  executeToolOnce,
  toolFingerprint,
  type ExecutionStore,
} from "@/lib/tool-execution.server";
import { hardenObjectSchema } from "@/lib/tool-param-meaning";
import { nativeCreateInput } from "@/lib/native-tool-input";

const userId = "11111111-1111-4111-8111-111111111111";
const token = "22222222-2222-4222-8222-222222222222";

// An atomic in-memory journal exercises the real helper, not the live database.
function journal(): ExecutionStore {
  const records = new Map<string, { status: string; result: unknown }>();
  const key = (user: string, operation: string, fingerprint: string) =>
    `${user}:${operation}:${fingerprint}`;
  return {
    async claim(user, operation, fingerprint) {
      const id = key(user, operation, fingerprint);
      const previous = records.get(id);
      if (previous)
        return previous.status === "succeeded"
          ? { state: "replay", result: previous.result }
          : { state: "blocked" };
      records.set(id, { status: "running", result: null });
      return { state: "execute", token };
    },
    async finish(user, operation, fingerprint, claimedToken, status, result) {
      if (claimedToken !== token) throw new Error("Invalid token");
      records.set(key(user, operation, fingerprint), { status, result });
    },
  };
}

beforeEach(() => {
  vi.stubGlobal("crypto", webcrypto);
  vi.clearAllMocks();
  mocks.rpc.mockResolvedValue({ data: { state: "execute", token }, error: null });
  mocks.rpc.mockImplementation(async (name: string) =>
    name === "lab_finish_tool_execution"
      ? { data: true, error: null }
      : { data: { state: "execute", token }, error: null },
  );
  mocks.insert.mockResolvedValue({ error: null });
  mocks.googleFetch.mockResolvedValue({ id: "created" });
  mocks.gmailFetch.mockResolvedValue({ id: "sent" });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("Durable write protection", () => {
  it("replays identical successful writes without a second external action", async () => {
    const store = journal();
    const run = vi.fn(async () => ({ id: "created" }));
    expect(await executeToolOnce(userId, "create", { name: "A" }, run, store)).toEqual({
      id: "created",
    });
    expect(await executeToolOnce(userId, "create", { name: "A" }, run, store)).toEqual({
      id: "created",
    });
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("blocks concurrent duplicate writes while the first action is running", async () => {
    const store = journal();
    let release = () => {};
    let signalStarted = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const started = new Promise<void>((resolve) => {
      signalStarted = resolve;
    });
    const run = vi.fn(async () => {
      signalStarted();
      await gate;
      return "done";
    });
    const first = executeToolOnce(userId, "create", { name: "A" }, run, store);
    await started;
    try {
      await expect(executeToolOnce(userId, "create", { name: "A" }, run, store)).rejects.toThrow(
        "Action déjà en cours",
      );
      expect(run).toHaveBeenCalledTimes(1);
    } finally {
      release();
    }
    expect(await first).toBe("done");
  });

  it("never automatically repeats an action after an uncertain external failure", async () => {
    const store = journal();
    const run = vi.fn(async () => {
      throw new Error("network timeout");
    });
    await expect(executeToolOnce(userId, "send", {}, run, store)).rejects.toThrow(
      "network timeout",
    );
    await expect(executeToolOnce(userId, "send", {}, run, store)).rejects.toThrow(
      "résultat incertain",
    );
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("blocks replay of an action returning a failed outcome", async () => {
    const store = journal();
    const run = vi.fn(async () => ({ ok: false }));
    await executeToolOnce(userId, "send", {}, run, store);
    await expect(executeToolOnce(userId, "send", {}, run, store)).rejects.toThrow(
      "résultat incertain",
    );
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("fails closed when the actual Supabase claim path is unavailable", async () => {
    mocks.rpc.mockResolvedValue({ data: null, error: { message: "unavailable" } });
    const run = vi.fn(async () => "sent");
    await expect(executeToolOnce(userId, "send", {}, run)).rejects.toThrow("aucune écriture");
    expect(run).not.toHaveBeenCalled();
  });

  it("normalizes object key order without collapsing distinct payloads", async () => {
    expect(canonicalInput({ b: 2, a: 1 })).toBe('{"a":1,"b":2}');
    expect(await toolFingerprint({ b: 2, a: 1 })).toBe(await toolFingerprint({ a: 1, b: 2 }));
    expect(await toolFingerprint({ a: 1 })).not.toBe(await toolFingerprint({ a: 2 }));
  });
});

describe("Real Google tool execution paths", () => {
  it("does not retry email writes on transient errors", async () => {
    mocks.gmailFetch.mockRejectedValue(new Error("503 network timeout"));
    const tools = buildAllTools(userId);
    if (!tools.send_email.execute) throw new Error("Missing send_email execution");
    const result = await tools.send_email.execute(
      { to: "alice@example.com", subject: "Objet", body: "Message" },
      { toolCallId: "test", messages: [] },
    );
    expect(result).toMatchObject({ error: "503 network timeout", attempts: 1 });
    expect(mocks.gmailFetch).toHaveBeenCalledTimes(1);
  });

  it("does not retry Drive writes on transient errors", async () => {
    mocks.googleFetch.mockRejectedValue(new Error("429 quota exceeded"));
    const tools = buildAllTools(userId);
    if (!tools.create_presentation.execute)
      throw new Error("Missing create_presentation execution");
    const result = await tools.create_presentation.execute(
      { title: "Rapport" },
      { toolCallId: "test", messages: [] },
    );
    expect(result).toMatchObject({ error: "429 quota exceeded", attempts: 1 });
    expect(mocks.googleFetch).toHaveBeenCalledTimes(1);
  });

  it("permits three retries only on a read path without claiming a write", async () => {
    vi.useFakeTimers();
    mocks.gmailFetch.mockRejectedValue(new Error("503 network timeout"));
    const tools = buildAllTools(userId);
    if (!tools.search_emails.execute) throw new Error("Missing search_emails execution");
    const pending = tools.search_emails.execute(
      { query: "is:unread", maxResults: 20 },
      { toolCallId: "test", messages: [] },
    );
    await vi.runAllTimersAsync();
    expect(await pending).toMatchObject({ attempts: 3 });
    expect(mocks.gmailFetch).toHaveBeenCalledTimes(3);
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
});

describe("Strict input contracts", () => {
  it("rejects forbidden keys on the real Google schema", () => {
    const schema = buildAllTools(userId).send_email.inputSchema;
    if (!(schema instanceof z.ZodObject)) throw new Error("Expected Zod object");
    expect(
      schema.safeParse({
        to: "alice@example.com",
        subject: "Objet",
        body: "Texte",
        user_id: userId,
      }).success,
    ).toBe(false);
  });

  it("rejects blank mandatory text on the real Google schema", () => {
    const schema = buildAllTools(userId).send_email.inputSchema;
    if (!(schema instanceof z.ZodObject)) throw new Error("Expected Zod object");
    expect(
      schema.safeParse({ to: "alice@example.com", subject: "   ", body: "Texte" }).success,
    ).toBe(false);
  });

  it("preserves names, defaults and optionality in the hardener used by Mackenzy", () => {
    const original = z.object({
      title: z.string(),
      notes: z.string().optional(),
      limit: z.number().default(10),
    });
    const hardened = hardenObjectSchema(original, "automatisation");
    expect(Object.keys(hardened.shape)).toEqual(["title", "notes", "limit"]);
    expect(hardened.parse({ title: " Rapport " })).toEqual({ title: "Rapport", limit: 10 });
    expect(hardened.safeParse({ title: "Rapport", user_id: userId }).success).toBe(false);
    expect(hardened.safeParse({ title: " " }).success).toBe(false);
  });

  it("constructs objective inputs and rejects empty objectives without dropping the parameter", () => {
    const schema = nativeCreateInput(z.object({ objective: z.string() }), "un projet");
    expect(schema.parse({ objective: " Préparer le rapport " })).toEqual({
      objective: "Préparer le rapport",
    });
    expect(schema.safeParse({ objective: " " }).success).toBe(false);
    expect(schema.safeParse({ objective: "Rapport", user_id: userId }).success).toBe(false);
  });
});

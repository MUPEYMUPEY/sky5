import { describe, expect, it, vi } from "vitest";
import { checkDedup, isGate } from "./engine.server";
import { parseFields } from "./ai.server";

vi.mock("@lovable.dev/ai-gateway", () => ({ streamResponse: vi.fn() }));
const db = (error: { code: string; message: string } | null) => ({ from: () => ({ insert: async () => ({ error }) }) }) as never;

describe("logic.dedup", () => {
  it("laisse passer une nouvelle clé", async () => expect(await checkDedup(db(null), "s", "u", "mail-1")).toBe(false));
  it("bloque une clé déjà vue", async () => expect(await checkDedup(db({ code: "23505", message: "dup" }), "s", "u", "mail-1")).toBe(true));
  it("refuse une clé vide", async () => expect(checkDedup(db(null), "s", "u", "  ")).rejects.toThrow());
  it("arrête la branche comme un filtre", () => { expect(isGate("logic.dedup")).toBe(true); expect(isGate("ia.extract")).toBe(false); });
});
describe("ia.extract fields", () => {
  it("lit nom: description", () => expect(parseFields("titre: objet\ndate_debut: ISO\nest_un_rdv: boolean").map((f) => f.name)).toEqual(["titre", "date_debut", "est_un_rdv"]));
});

import { describe, expect, it } from "vitest";
import { isDrawnSignature } from "@/skysygn/lib/signing-schema";

describe("signature dessinée", () => {
  it("accepte une image PNG en data URL", () => expect(isDrawnSignature("data:image/png;base64,iVBORw0KGgo=")).toBe(true));
  it("refuse un autre contenu", () => expect(isDrawnSignature("data:image/svg+xml;base64,PHN2Zz4=")).toBe(false));
});

import { describe, expect, it } from "vitest";
import { qualifiesAppEvent } from "@/skyflow/lib/event-rules";
const today = "2026-12-14";
describe("Règles Bloc 1", () => {
  it("période clôturée seulement si verrouillée", () => {
    expect(qualifiesAppEvent("skycomptable:period_closed", { is_locked: true }, today)).toBe(true);
    expect(qualifiesAppEvent("skycomptable:period_closed", { is_locked: false }, today)).toBe(false);
  });
  it("impayé critique au-delà de 60 jours avec un reste dû", () => {
    expect(qualifiesAppEvent("angelo:critical_aging_balance", { due_date: "2026-10-01", amount_residual: 120 }, today)).toBe(true);
    expect(qualifiesAppEvent("angelo:critical_aging_balance", { due_date: "2026-11-01", amount_residual: 120 }, today)).toBe(false);
    expect(qualifiesAppEvent("angelo:critical_aging_balance", { due_date: "2026-10-01", amount_residual: 0 }, today)).toBe(false);
  });
});

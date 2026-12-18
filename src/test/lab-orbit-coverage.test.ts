import { describe, expect, it } from "vitest";
import { applications } from "@/lib/laboratory";
import { SKY_APPS } from "@/components/AppOrbit";

describe("Navigation de toutes les applications depuis Aura", () => {
  it("ouvre chaque application du catalogue depuis le menu orbital", () => {
    const destinations = new Set(SKY_APPS.map((app) => app.to));
    for (const app of applications) expect(destinations.has(app.to), app.key).toBe(true);
  });
  it("ouvre Pascal à son adresse existante", () => {
    expect(SKY_APPS.find((app) => app.id === "pascal")?.to).toBe("/pascal");
  });
  it("ouvre Sky Facturation à son adresse existante", () => {
    expect(SKY_APPS.find((app) => app.id === "skyfacturation")?.to).toBe("/skyfacturation");
  });
});

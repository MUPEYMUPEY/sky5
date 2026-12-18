import { describe, it, expect } from "vitest";
import { emailLimit, planEmail, renderPersonalized } from "@/lib/template-personalization";
import {
  ST_TEMPLATES,
  templateById,
  templateConfiguration,
  validateTemplateValues,
} from "@/smartteams/lib/st-templates";
import { templateActionArguments } from "@/smartteams/lib/st-template-policy";

const fallback = { subject: "Relance", body: "Bonjour" };
const uuid = "00000000-0000-4000-8000-000000000001";
const base = {
  installationId: uuid,
  frequency: "daily" as const,
  time: "09:00",
  timezone: "UTC",
  intervalMinutes: 30,
};

describe("personnalisation des e-mails Mackenzy", () => {
  it("remplit les variables quand toutes les données sont là", () => {
    const r = renderPersonalized("Bonjour {{nom}}", { nom: "Ana" });
    expect(r).toEqual({ content: "Bonjour Ana", missing: [] });
  });
  it("marque une variable manquante et repasse en brouillon", () => {
    const p = planEmail(
      { email_mode: "direct", email_subject: "Devis {{numero}}", email_body: "Bonjour {{nom}}" },
      fallback,
      { nom: "Ana" },
      "ana@client.fr",
    );
    expect(p.subject).toBe("Devis [numero à compléter]");
    expect(p.missing).toEqual(["numero"]);
    expect(p.mode).toBe("draft");
  });
  it("envoie directement seulement si tout est complet et autorisé", () => {
    const p = planEmail(
      { email_mode: "direct", email_subject: "Devis", email_body: "Bonjour {{nom}}" },
      fallback,
      { nom: "Ana" },
      "ana@client.fr",
    );
    expect(p.mode).toBe("direct");
  });
  it("refuse l'envoi direct vers un domaine exclu", () => {
    const p = planEmail(
      { email_mode: "direct", excluded_domains: "@concurrent.fr, test.com" },
      fallback,
      {},
      "x@Concurrent.fr",
    );
    expect(p.excluded).toBe(true);
    expect(p.mode).toBe("draft");
  });
  it("respecte la limite d'e-mails par passage", () => {
    expect(emailLimit({ email_limit: "3" })).toBe(3);
    expect(emailLimit({ email_limit: "50" })).toBe(Infinity);
    expect(emailLimit({})).toBe(Infinity);
  });
  it("garde le comportement d'avant sans objet ni message enregistrés", () => {
    expect(planEmail({}, fallback, {}, "a@b.fr")).toMatchObject({
      mode: "draft",
      subject: "Relance",
      body: "Bonjour",
    });
    expect(planEmail({}, fallback, {}, "a@b.fr", true).mode).toBe("direct");
  });
});

describe("personnalisation des modèles Smart Teams", () => {
  it("propose consignes, limite et validation sur les 4 modèles", () => {
    for (const t of ST_TEMPLATES)
      expect(t.fields.map((f) => f.key)).toEqual(
        expect.arrayContaining(["consignes", "limite", "validation"]),
      );
  });
  it("injecte les valeurs dans les étapes", () => {
    const c = templateConfiguration(
      { ...base, templateId: "factures-impayees", values: { notification: "a@b.fr", limite: "4" } },
      ["00000000-0000-4000-8000-000000000002", "00000000-0000-4000-8000-000000000003"],
    );
    expect(c.pipeline_steps?.[0]?.instructions).toContain("au maximum 4 facture(s)");
  });
  it("accepte une ancienne installation sans les nouveaux réglages", () => {
    const v = validateTemplateValues(templateById("support-client"), { canal: uuid, urgence: "urgent" });
    expect(v).toMatchObject({ limite: "2", validation: "brouillon", consignes: "" });
  });
  it("refuse une limite hors bornes et un choix inconnu", () => {
    const t = templateById("support-client");
    expect(() => validateTemplateValues(t, { canal: uuid, limite: "99" })).toThrow();
    expect(() => validateTemplateValues(t, { canal: uuid, validation: "envoi" })).toThrow();
  });
  it("bloque l'alerte SkyTalky quand aucun canal n'a été choisi", () => {
    const c = templateConfiguration(
      { ...base, templateId: "factures-impayees", values: { notification: "a@b.fr" } },
      ["00000000-0000-4000-8000-000000000002", "00000000-0000-4000-8000-000000000003"],
    );
    expect(() => templateActionArguments(c, "skytalky__poster_message", {})).toThrow();
  });
});

describe("envoi automatique Smart Teams", () => {
  const ids = ["00000000-0000-4000-8000-000000000002", "00000000-0000-4000-8000-000000000003"];
  it("autorise l'envoi Sendy seulement en mode auto", () => {
    const auto = templateConfiguration(
      { ...base, templateId: "factures-impayees", values: { notification: "a@b.fr", validation: "auto" } },
      ids,
    );
    expect(auto.allowed_actions).toContain("sendy__envoyer_email_sendy");
    const draft = templateConfiguration(
      { ...base, templateId: "factures-impayees", values: { notification: "a@b.fr" } },
      ids,
    );
    expect(draft.allowed_actions).not.toContain("sendy__envoyer_email_sendy");
  });
  it("n'ajoute pas l'envoi à un modèle sans e-mails", () => {
    const c = templateConfiguration(
      { ...base, templateId: "support-client", values: { canal: uuid, validation: "auto" } },
      ids,
    );
    expect(c.allowed_actions).not.toContain("sendy__envoyer_email_sendy");
  });
});

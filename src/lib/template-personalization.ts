/** Browser-safe, deterministic interpolation; no evaluation and no AI-generated variables. */
export type PersonalizationField = {
  key: string;
  label: string;
  kind: "text" | "textarea" | "select" | "number";
  value: string;
  optional?: boolean;
  min?: number;
  max?: number;
  options?: { value: string; label: string }[];
  variables?: string[];
};
export function templateVariables(text: string): string[] {
  return [...new Set([...text.matchAll(/\{\{([a-z_]+)\}\}/g)].map((m) => m[1] ?? ""))];
}
export function validatePersonalization(field: PersonalizationField, value: string) {
  if (!value && !field.optional) throw new Error(`${field.label} : valeur requise.`);
  if (value.length > (field.kind === "textarea" ? 4000 : 500))
    throw new Error(`${field.label} : texte trop long.`);
  if (field.options && !field.options.some((o) => o.value === value))
    throw new Error(`${field.label} : choix invalide.`);
  if (field.variables && templateVariables(value).some((key) => !field.variables?.includes(key)))
    throw new Error(`${field.label} : variable inconnue.`);
  if (
    value.replace(/\{\{[a-z_]+\}\}/g, "").includes("{{") ||
    value.replace(/\{\{[a-z_]+\}\}/g, "").includes("}}")
  )
    throw new Error(`${field.label} : balise invalide.`);
}
export function renderPersonalized(text: string, data: Record<string, string>) {
  const missing: string[] = [];
  const content = text.replace(/\{\{([a-z_]+)\}\}/g, (_, key: string) => {
    const value = data[key];
    if (value === undefined || !value.trim()) {
      missing.push(key);
      return `[${key} à compléter]`;
    }
    return value;
  });
  return { content, missing: [...new Set(missing)] };
}
export function emailMode(values: Record<string, string>, legacyDirect = false) {
  return values["email_mode"] === "direct" || (values["email_mode"] === undefined && legacyDirect)
    ? "direct"
    : "draft";
}
export function emailFields(variables: string[]): PersonalizationField[] {
  return [
    {
      key: "email_subject",
      label: "Objet de l’e-mail",
      kind: "text",
      value: "{{objet}}",
      variables: ["objet", ...variables],
    },
    {
      key: "email_body",
      label: "Message",
      kind: "textarea",
      value: "{{contenu}}",
      variables: ["contenu", ...variables],
    },
    {
      key: "email_signature",
      label: "Signature supplémentaire",
      kind: "textarea",
      value: "",
      optional: true,
      variables: [],
    },
    {
      key: "email_mode",
      label: "Mode d’envoi",
      kind: "select",
      value: "draft",
      options: [
        { value: "draft", label: "Brouillon à valider" },
        { value: "direct", label: "Envoi automatique autorisé" },
      ],
    },
    {
      key: "email_limit",
      label: "E-mails maximum par passage",
      kind: "number",
      value: "5",
      min: 1,
      max: 20,
    },
    {
      key: "excluded_domains",
      label: "Domaines e-mail exclus (séparés par des virgules)",
      kind: "text",
      value: "",
      optional: true,
    },
  ];
}
export function emailExcluded(email: string, domains: string) {
  const domain = email.trim().toLowerCase().split("@")[1] ?? "";
  return domains
    .split(/[,;\s]+/)
    .map((s) => s.trim().toLowerCase().replace(/^@/, ""))
    .filter(Boolean)
    .includes(domain);
}
export type PlannedEmail = {
  mode: "draft" | "direct";
  subject: string;
  body: string;
  missing: string[];
  excluded: boolean;
};
/**
 * Decides how a templated email goes out. Direct sending only when the user chose it,
 * every variable resolved and the domain is not excluded; otherwise a draft (or skip when excluded).
 * Without a saved template, the given fallback texts are used unchanged (legacy automations).
 */
export function planEmail(
  values: Record<string, string>,
  fallback: { subject: string; body: string },
  data: Record<string, string>,
  email: string,
  legacyDirect = false,
): PlannedEmail {
  const subject = renderPersonalized(values["email_subject"] ?? fallback.subject, data);
  const body = renderPersonalized(values["email_body"] ?? fallback.body, data);
  const signature = (values["email_signature"] ?? "").trim();
  const missing = [...new Set([...subject.missing, ...body.missing])];
  const excluded = emailExcluded(email, values["excluded_domains"] ?? "");
  return {
    mode: emailMode(values, legacyDirect) === "direct" && !missing.length && !excluded ? "direct" : "draft",
    subject: subject.content,
    body: signature ? `${body.content}\n\n${signature}` : body.content,
    missing,
    excluded,
  };
}
export function emailLimit(values: Record<string, string>) {
  const n = Number(values["email_limit"]);
  return Number.isInteger(n) && n >= 1 && n <= 20 ? n : Infinity;
}

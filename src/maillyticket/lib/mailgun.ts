const DEFAULT_MAILGUN_API_BASE = "https://api.mailgun.net";

/**
 * Mailgun domains are region-specific: a domain hosted in Europe is only served
 * by https://api.eu.mailgun.net, and calling the US host for it fails with 401.
 * The base URL therefore comes from the MAILGUN_API_BASE project secret.
 */
export function mailgunApiBase(value: string | undefined) {
  const trimmed = value?.trim();
  if (!trimmed) return DEFAULT_MAILGUN_API_BASE;
  return trimmed.replace(/\/+$/, "");
}

export function mailgunMessagesUrl(base: string | undefined, domain: string) {
  return `${mailgunApiBase(base)}/v3/${encodeURIComponent(domain)}/messages`;
}

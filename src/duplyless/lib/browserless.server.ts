import type { SupabaseClient } from "@supabase/supabase-js";
import { getUserBrowserlessConfig } from "@/lib/browserless.server";

/** The Lab saves BQL endpoints; DUPLYLESS calls the sibling REST endpoints. */
export async function duplylessBrowserlessConfig(
  client: SupabaseClient<any>, userId: string,
  secrets: { apiKey?: string; endpoint?: string },
) {
  const fallback = secrets.apiKey?.trim()
    ? { apiKey: secrets.apiKey, endpoint: secrets.endpoint || "https://production-sfo.browserless.io" }
    : undefined;
  const config = await getUserBrowserlessConfig(client, userId, fallback);
  const endpoint = new URL(config.endpoint);
  endpoint.pathname = endpoint.pathname.replace(/\/bql\/?$/, "").replace(/\/$/, "");
  endpoint.search = "";
  endpoint.hash = "";
  return { apiKey: config.apiKey, endpoint: endpoint.toString().replace(/\/$/, "") };
}
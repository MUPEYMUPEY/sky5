import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/skyflow/types";

export type SfClient = SupabaseClient<Database>;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const sf = (c: any): SfClient => c as SfClient;

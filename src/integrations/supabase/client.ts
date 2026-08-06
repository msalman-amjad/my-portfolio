// Supabase client — reads VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY (or VITE_SUPABASE_PUBLISHABLE_KEY).
import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

function createSupabaseClient() {
  let SUPABASE_URL =
    import.meta.env.VITE_SUPABASE_URL ||
    (typeof process !== "undefined"
      ? process.env?.VITE_SUPABASE_URL || process.env?.SUPABASE_URL
      : undefined);
  if (SUPABASE_URL) SUPABASE_URL = SUPABASE_URL.replace(/^"|"$/g, "").replace(/^'|'$/g, "");

  let SUPABASE_KEY =
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    (typeof process !== "undefined"
      ? process.env?.VITE_SUPABASE_PUBLISHABLE_KEY || process.env?.SUPABASE_PUBLISHABLE_KEY
      : undefined);
  if (SUPABASE_KEY) SUPABASE_KEY = SUPABASE_KEY.replace(/^"|"$/g, "").replace(/^'|'$/g, "");

  try {
    const client = createClient<Database>(SUPABASE_URL, SUPABASE_KEY, {
      auth: {
        storage: typeof window !== "undefined" ? localStorage : undefined,
        persistSession: true,
        autoRefreshToken: true,
      },
    });
    return client;
  } catch (err) {
    console.error("[Supabase] createClient threw:", err);
    throw err;
  }
}

let _supabase: ReturnType<typeof createSupabaseClient> | undefined;

// Import the supabase client like this:
// import { supabase } from "@/integrations/supabase/client";
export const supabase = new Proxy({} as ReturnType<typeof createSupabaseClient>, {
  get(_, prop, receiver) {
    if (!_supabase) _supabase = createSupabaseClient();
    return Reflect.get(_supabase, prop, receiver);
  },
});

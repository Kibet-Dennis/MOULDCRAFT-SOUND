import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseConfig } from "./env";
import type { Database } from "./database.types";

export async function createSupabaseServerClient({
  readOnlyCookies = false
}: {
  readOnlyCookies?: boolean;
} = {}) {
  const config = getSupabaseConfig();
  if (!config) {
    throw new Error("Supabase is not configured. Set the Supabase URL and public key.");
  }

  const cookieStore = await cookies();

  return createServerClient<Database>(config.url, config.key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        if (readOnlyCookies) return;
        cookiesToSet.forEach(({ name, value, options }) => {
          cookieStore.set(name, value, options);
        });
      }
    }
  });
}

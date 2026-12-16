import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "./server";

export async function requireAdmin({ readOnlyCookies = false }: { readOnlyCookies?: boolean } = {}) {
  const supabase = await createSupabaseServerClient({ readOnlyCookies });
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError) {
    throw new Error("Unable to verify the Supabase session.");
  }
  if (!user) redirect("/admin/login");

  const { data: admin, error: adminError } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminError) {
    throw new Error("Unable to verify admin access.");
  }
  if (!admin) redirect("/admin/login?error=not-authorized");

  return { supabase, user };
}

"use server";

import { redirect } from "next/navigation";
import { getSupabaseConfig } from "@/lib/supabase/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function signInAdmin(formData: FormData) {
  if (!getSupabaseConfig()) redirect("/admin/login?error=not-configured");

  const email = formData.get("email");
  const password = formData.get("password");
  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    redirect("/admin/login?error=invalid-credentials");
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });

  if (error) redirect("/admin/login?error=invalid-credentials");
  redirect("/admin");
}

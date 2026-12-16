"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { QuoteStatus } from "@/lib/supabase/database.types";

const statuses = new Set<QuoteStatus>([
  "new",
  "contacted",
  "in_progress",
  "completed",
  "archived"
]);

export async function signOutAdmin() {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error("Unable to sign out of the admin dashboard.");
  redirect("/admin/login");
}

export async function updateQuoteStatus(formData: FormData) {
  const id = formData.get("id");
  const status = formData.get("status");

  if (typeof id !== "string" || !id || typeof status !== "string" || !statuses.has(status as QuoteStatus)) {
    throw new Error("The quote status update is invalid.");
  }

  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("quote_requests")
    .update({ status: status as QuoteStatus })
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) throw new Error("Unable to update the quote request.");
  if (!data) throw new Error("The quote request no longer exists or is inaccessible.");

  revalidatePath("/admin");
}

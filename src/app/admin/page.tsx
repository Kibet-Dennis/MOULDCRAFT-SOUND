import type { Metadata } from "next";
import { AdminDashboard } from "./dashboard";
import { requireAdmin } from "@/lib/supabase/admin";
import { getSupabaseConfig } from "@/lib/supabase/env";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Enquiry dashboard | Mouldcraft Sound",
  robots: { index: false, follow: false }
};

export default async function AdminPage() {
  if (!getSupabaseConfig()) {
    return (
      <main className="admin-shell">
        <section className="admin-login-card">
          <p className="eyebrow">MOULDCRAFT SOUND · ADMIN</p>
          <h1>Supabase setup required</h1>
          <p>Add the project URL and public anon key to your environment before opening the enquiry dashboard.</p>
          <a className="admin-back-link" href="/admin/login">Continue to admin sign in</a>
        </section>
      </main>
    );
  }

  const { supabase, user } = await requireAdmin({ readOnlyCookies: true });
  const { data: requests, error } = await supabase
    .from("quote_requests")
    .select("id, name, email, phone, service, event_date, venue, message, status, created_at")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) throw new Error("Unable to load quote requests.");

  return <AdminDashboard requests={requests ?? []} email={user.email ?? "Admin"} />;
}

import type { Metadata } from "next";
import Link from "next/link";
import { signInAdmin } from "./actions";
import { getSupabaseConfig } from "@/lib/supabase/env";
import { signOutAdmin } from "../actions";

export const metadata: Metadata = {
  title: "Admin sign in | Mouldcraft Sound",
  robots: { index: false, follow: false }
};

const messages: Record<string, string> = {
  "invalid-credentials": "Those sign-in details could not be verified.",
  "not-authorized": "This Supabase account is not authorized to view enquiries.",
  "not-configured": "Admin sign-in needs Supabase environment variables before it can be used."
};

export default async function AdminLoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const configured = Boolean(getSupabaseConfig());

  return (
    <main className="admin-shell">
      <section className="admin-login-card">
        <Link className="admin-back-link" href="/">← Back to Mouldcraft Sound</Link>
        <p className="eyebrow">MOULDCRAFT SOUND · ADMIN</p>
        <h1>Enquiry dashboard</h1>
        <p>Sign in with an authorized team account to manage quote requests.</p>
        {error && messages[error] && <p className="admin-notice" role="alert">{messages[error]}</p>}
        {!configured ? (
          <p className="admin-notice" role="status">
            Set <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to enable Supabase.
          </p>
        ) : (
          <form action={signInAdmin} className="admin-login-form">
            <label htmlFor="admin-email">Email address</label>
            <input id="admin-email" name="email" type="email" autoComplete="username" required maxLength={254} />
            <label htmlFor="admin-password">Password</label>
            <input id="admin-password" name="password" type="password" autoComplete="current-password" required />
            <button className="button button-primary" type="submit">Sign in</button>
          </form>
        )}
        {error === "not-authorized" && (
          <form action={signOutAdmin}>
            <button className="admin-text-button" type="submit">Sign out of this account</button>
          </form>
        )}
      </section>
    </main>
  );
}

import { signOutAdmin, updateQuoteStatus } from "./actions";
import type { QuoteRequestRow, QuoteStatus } from "@/lib/supabase/database.types";

const statusLabels: Record<QuoteStatus, string> = {
  new: "New",
  contacted: "Contacted",
  in_progress: "In progress",
  completed: "Completed",
  archived: "Archived"
};

export function AdminDashboard({
  requests,
  email
}: {
  requests: QuoteRequestRow[];
  email: string;
}) {
  const newRequests = requests.filter((request) => request.status === "new").length;
  const activeRequests = requests.filter((request) => request.status === "contacted" || request.status === "in_progress").length;

  return (
    <main className="admin-shell">
      <div className="admin-dashboard">
        <header className="admin-header">
          <div>
            <a className="admin-back-link" href="/">MOULDCRAFT SOUND</a>
            <h1>Quote requests</h1>
            <p>Signed in as {email}</p>
          </div>
          <form action={signOutAdmin}>
            <button className="admin-text-button" type="submit">Sign out</button>
          </form>
        </header>
        <div className="admin-stats" aria-label="Request summary">
          <article><span>LOADED REQUESTS</span><strong>{requests.length}</strong></article>
          <article><span>NEW</span><strong>{newRequests}</strong></article>
          <article><span>IN PROGRESS</span><strong>{activeRequests}</strong></article>
        </div>
        <section className="admin-requests">
          <div className="admin-section-heading">
            <div><p className="eyebrow">INBOX</p><h2>Recent enquiries</h2></div>
            <span>Showing the latest {requests.length} requests</span>
          </div>
          {requests.length === 0 ? (
            <p className="admin-empty">No quote requests have been received yet.</p>
          ) : (
            <div className="admin-request-list">
              {requests.map((request) => (
                <article className="admin-request" key={request.id}>
                  <div className="admin-request-main">
                    <div className="admin-request-heading">
                      <div><h3>{request.name}</h3><span>{request.service}</span></div>
                      <span className={`admin-status status-${request.status}`}>{statusLabels[request.status]}</span>
                    </div>
                    <div className="admin-request-meta">
                      <a href={`mailto:${request.email}`}>{request.email}</a>
                      {request.phone && <a href={`tel:${request.phone}`}>{request.phone}</a>}
                      <time dateTime={request.created_at}>{new Date(request.created_at).toLocaleString("en-KE", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Nairobi" })}</time>
                    </div>
                    {(request.event_date || request.venue) && (
                      <p className="admin-event-details">
                        {request.event_date && <>Event date: {request.event_date}</>}
                        {request.event_date && request.venue && " · "}
                        {request.venue && <>Venue: {request.venue}</>}
                      </p>
                    )}
                    <p className="admin-message">{request.message}</p>
                  </div>
                  <form action={updateQuoteStatus} className="admin-status-form">
                    <input type="hidden" name="id" value={request.id} />
                    <label className="sr-only" htmlFor={`status-${request.id}`}>Update status for {request.name}</label>
                    <select id={`status-${request.id}`} name="status" defaultValue={request.status}>
                      {Object.entries(statusLabels).map(([status, label]) => (
                        <option key={status} value={status}>{label}</option>
                      ))}
                    </select>
                    <button className="admin-update-button" type="submit">Save status</button>
                  </form>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

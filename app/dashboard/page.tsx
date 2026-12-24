import Link from "next/link";
import { money } from "@/lib/money";
import { requireWorkspace } from "@/lib/session";

export default async function Dashboard() {
  const { supabase, org, role } = await requireWorkspace();
  const count = (table: string) =>
    supabase.from(table).select("id", { count: "exact", head: true }).eq("organization_id", org.id);

  const [quotes, customers, accepted, recent] = await Promise.all([
    count("qs_quotes"),
    count("qs_customers"),
    count("qs_quotes").eq("status", "accepted"),
    supabase
      .from("qs_quotes")
      .select("id, quote_number, title, total_cents, currency, status")
      .eq("organization_id", org.id)
      .order("created_at", { ascending: false })
      .limit(5),
  ]);
  if (recent.error) throw recent.error;

  const stats = [["Quotes", quotes.count], ["Customers", customers.count], ["Accepted", accepted.count]] as const;

  return (
    <>
      <div className="page-head">
        <div><h1>{org.name}</h1><p className="muted">Your quoting workspace.</p></div>
        <Link href="/dashboard/quotes/new" className="btn primary">+ Create quote</Link>
      </div>
      <div className="stats">
        {stats.map(([label, value]) => (
          <div className="card stat" key={label}><span className="muted">{label}</span><strong>{value ?? "—"}</strong></div>
        ))}
        <div className="card stat"><span className="muted">Role</span><strong className="small-stat">{role}</strong></div>
      </div>
      <div className="card table-card">
        <div className="section-head"><h2>Recent quotes</h2></div>
        {recent.data.length ? (
          <div className="quote-list">
            {recent.data.map((q) => (
              <div className="quote-row" key={q.id}>
                <div><strong>{q.quote_number}</strong><span>{q.title || "Untitled quote"}</span></div>
                <div><strong>{money(q.total_cents, q.currency)}</strong><span className="status">{q.status}</span></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty">
            <h3>No quotes yet</h3>
            <p className="muted">Create your first quote to start using QuoteSnap.</p>
            <Link href="/dashboard/quotes/new" className="btn primary">Create first quote</Link>
          </div>
        )}
      </div>
    </>
  );
}

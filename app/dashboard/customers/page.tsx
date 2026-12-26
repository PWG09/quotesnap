import { requireWorkspace } from "@/lib/session";

export default async function Customers() {
  const { supabase, org } = await requireWorkspace();
  const { data, error } = await supabase
    .from("qs_customers")
    .select("id, name, email, phone, created_at")
    .eq("organization_id", org.id)
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) throw error;

  return (
    <>
      <div className="page-head"><div><h1>Customers</h1><p className="muted">Your 50 most recent customers.</p></div></div>
      <div className="card table-card">
        {data.length ? (
          <div className="quote-list">
            {data.map((c) => (
              <div className="quote-row" key={c.id}>
                <div><strong>{c.name}</strong><span>{c.email || c.phone || "No contact details"}</span></div>
                <span className="muted">{new Date(c.created_at).toLocaleDateString("en-US")}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty"><h3>No customers yet</h3><p className="muted">Customers appear here when you create quotes for them.</p></div>
        )}
      </div>
    </>
  );
}

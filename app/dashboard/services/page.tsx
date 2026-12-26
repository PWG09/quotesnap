import { money } from "@/lib/money";
import { requireWorkspace } from "@/lib/session";

export default async function Services() {
  const { supabase, org } = await requireWorkspace();
  const { data, error } = await supabase
    .from("qs_services")
    .select("id, name, description, default_price_cents")
    .eq("organization_id", org.id)
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) throw error;

  return (
    <>
      <div className="page-head"><div><h1>Services</h1><p className="muted">Reusable services and default prices.</p></div></div>
      <div className="card table-card">
        {data.length ? (
          <div className="quote-list">
            {data.map((s) => (
              <div className="quote-row" key={s.id}>
                <div><strong>{s.name}</strong><span>{s.description || "No description"}</span></div>
                <strong>{money(s.default_price_cents, org.currency)}</strong>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty"><h3>No services yet</h3><p className="muted">Saved services will be listed here.</p></div>
        )}
      </div>
    </>
  );
}

import { requireWorkspace } from "@/lib/session";

export default async function Settings() {
  const { user, org } = await requireWorkspace();
  const rows = [
    ["Business", org.name],
    ["URL slug", org.slug],
    ["Currency", org.currency],
    ["Plan", `${org.plan} · ${org.subscription_status}`],
  ];
  return (
    <>
      <h1>Settings</h1>
      <div className="card form-card">
        <h2>Workspace</h2>
        <div className="settings-grid">
          {rows.map(([label, value]) => <div key={label}><span className="muted">{label}</span><strong>{value}</strong></div>)}
        </div>
        <p className="muted">Account: {user.email}</p>
      </div>
    </>
  );
}

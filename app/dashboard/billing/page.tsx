import { requireWorkspace } from "@/lib/session";

export default async function Billing() {
  const { org } = await requireWorkspace();
  return (
    <>
      <h1>Billing</h1>
      <div className="card form-card">
        <span className="muted">Current plan</span>
        <h2 className="small-stat">{org.plan}</h2>
        <p className="muted">Status: {org.subscription_status}</p>
        <p className="muted">Paid plans will be available here once online billing is ready.</p>
      </div>
    </>
  );
}

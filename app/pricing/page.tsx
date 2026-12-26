import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export const metadata = { title: "Pricing" };

const PLANS = [
  { name: "Free", price: "$0", text: "5 quotes/month" },
  { name: "Starter", price: "$9", text: "50 quotes/month" },
  { name: "Pro", price: "$19", text: "Unlimited quotes" },
  { name: "Business", price: "$39", text: "Teams and advanced features" },
];

export default function Pricing() {
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <h1>Simple pricing</h1>
        <p className="muted">Start free. Paid plans open once online billing is ready.</p>
        <div className="grid grid-4 gap-top">
          {PLANS.map((plan) => (
            <div className="card" key={plan.name}>
              <h2>{plan.name}</h2>
              <div className="price">{plan.price}<small>/mo</small></div>
              <p>{plan.text}</p>
              {plan.name === "Free" ? (
                <Link href="/signup" className="btn primary">Start free</Link>
              ) : (
                <button className="btn secondary" disabled>Coming soon</button>
              )}
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

const BENEFITS = [
  ["Quotes in one place", "Create, review and track quotes from your workspace."],
  ["Customer-ready links", "Share a public quote without exposing your private dashboard."],
  ["Built around your business", "Keep customers, services and quotes inside one workspace."],
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero container">
          <div className="eyebrow">Simple quoting for small businesses</div>
          <h1>Create clear quotes. Send them fast.</h1>
          <p>Create professional estimates, keep customers organized, and share a secure quote link without juggling spreadsheets.</p>
          <div className="hero-actions">
            <Link href="/signup" className="btn primary">Create free account</Link>
            <Link href="/pricing" className="btn secondary">View pricing</Link>
          </div>
        </section>
        <section className="section container">
          <div className="grid">
            {BENEFITS.map(([title, text]) => (
              <div className="card" key={title}><h2 className="card-title">{title}</h2><p className="muted">{text}</p></div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

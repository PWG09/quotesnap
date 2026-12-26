import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { TOOLS } from "@/lib/tools";

export const metadata = { title: "Free estimate calculators" };

export default function Tools() {
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <h1>Free estimate calculators</h1>
        <p className="muted">Useful calculators for service businesses.</p>
        <div className="grid gap-top">
          {Object.entries(TOOLS).map(([slug, name]) => (
            <Link href={`/tools/${slug}`} className="card" key={slug}>
              <h2 className="card-title">{name} estimate calculator</h2>
              <p className="muted">Calculate a starting estimate and create a professional quote.</p>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}

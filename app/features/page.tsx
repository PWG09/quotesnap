import { SiteHeader } from "@/components/site-header";

export const metadata = { title: "Features" };

const FEATURES = [
  ["Quotes", "Create a quote in one step and see when your customer accepts it."],
  ["Customers", "Every customer you quote is saved to your workspace."],
  ["Share links", "Send a private link your customer can open and accept on any device."],
];

export default function Features() {
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <h1>Features</h1>
        <p className="muted">Everything needed to create, share and track professional quotes.</p>
        <div className="grid gap-top">
          {FEATURES.map(([title, text]) => (
            <div className="card" key={title}><h2 className="card-title">{title}</h2><p>{text}</p></div>
          ))}
        </div>
      </main>
    </>
  );
}

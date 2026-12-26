import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { money } from "@/lib/money";
import { createClient } from "@/lib/supabase/server";

// Private links should never show up in search results.
export const metadata: Metadata = { title: "Your quote", robots: { index: false, follow: false } };

type Quote = {
  organization_name: string;
  quote_number: string;
  status: string;
  title: string | null;
  notes: string | null;
  subtotal_cents: number;
  discount_cents: number;
  tax_cents: number;
  total_cents: number;
  currency: string;
};
type Item = { description: string; quantity: number; unit_price_cents: number; line_total_cents: number };
type Props = { params: Promise<{ token: string }>; searchParams: Promise<{ error?: string }> };

export default async function PublicQuote({ params, searchParams }: Props) {
  const { token } = await params;
  if (!/^[0-9a-f-]{72}$/.test(token)) notFound();

  const supabase = await createClient();
  const [quotes, items] = await Promise.all([
    supabase.rpc("qs_get_public_quote", { p_token: token }),
    supabase.rpc("qs_get_public_quote_items", { p_token: token }),
  ]);
  if (quotes.error) throw quotes.error;
  if (items.error) throw items.error;
  const quote = (quotes.data as Quote[])[0];
  if (!quote) notFound();

  const amount = (cents: number) => money(cents, quote.currency);
  const canAccept = ["draft", "sent", "viewed"].includes(quote.status);

  return (
    <main className="container public-wrap">
      <div className="quote">
        <p className="eyebrow">{quote.organization_name}</p>
        <h1 className="break">{quote.title || "Service quote"}</h1>
        <p className="muted">Quote {quote.quote_number}</p>
        <div className="line-items">
          {(items.data as Item[]).map((item, i) => (
            <div className="line-item" key={i}>
              <div><strong className="break">{item.description}</strong><span>{item.quantity} × {amount(item.unit_price_cents)}</span></div>
              <strong>{amount(item.line_total_cents)}</strong>
            </div>
          ))}
        </div>
        <div className="totals">
          <div><span>Subtotal</span><strong>{amount(quote.subtotal_cents)}</strong></div>
          {quote.discount_cents > 0 && <div><span>Discount</span><strong>-{amount(quote.discount_cents)}</strong></div>}
          <div><span>Tax</span><strong>{amount(quote.tax_cents)}</strong></div>
          <div className="grand"><span>Total</span><strong>{amount(quote.total_cents)}</strong></div>
        </div>
        {quote.notes && <div className="quote-notes"><strong>Notes</strong><p>{quote.notes}</p></div>}
        {canAccept ? (
          <form action="/api/public/quote/accept" method="post">
            <input type="hidden" name="token" value={token} />
            {(await searchParams).error && <div className="error" role="alert">We couldn&apos;t accept this quote. Please try again or contact the business.</div>}
            <button className="btn primary full">Accept quote</button>
          </form>
        ) : (
          <div className="success result" role="status">This quote is {quote.status}.</div>
        )}
      </div>
    </main>
  );
}

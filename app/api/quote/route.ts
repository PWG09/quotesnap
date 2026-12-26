import { createHash, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { money } from "@/lib/money";
import { getUser } from "@/lib/session";

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export async function POST(req: Request) {
  const { supabase, user } = await getUser();
  if (!user) return fail("Sign in required.", 401);

  const body = await req.json().catch(() => null);
  const customerName = text(body?.customerName);
  const description = text(body?.description);
  const price = text(body?.price) ? Number(body.price) : NaN;
  if (!customerName || customerName.length > 160) return fail("Enter a valid customer name.", 400);
  if (!description || description.length > 5000) return fail("Enter a job description under 5,000 characters.", 400);
  if (!(price >= 0 && price <= 100_000_000)) return fail("Enter a valid price.", 400);

  const { data: member } = await supabase
    .from("qs_organization_members")
    .select("role, org:qs_organizations(id, currency)")
    .eq("user_id", user.id)
    .order("created_at")
    .limit(1)
    .maybeSingle<{ role: string; org: { id: string; currency: string } }>();
  if (!member) return fail("Set up your business before creating a quote.", 409);
  if (member.role === "viewer") return fail("Your account cannot create quotes.", 403);
  const { org } = member;

  const customer = await supabase
    .from("qs_customers")
    .insert({ organization_id: org.id, name: customerName })
    .select("id")
    .single();
  if (customer.error) {
    console.error("quote_customer_failed", customer.error);
    return fail("We couldn't save the customer. Please try again.", 500);
  }

  const cents = Math.round(price * 100);
  const quoteNumber = `QS-${Date.now().toString(36)}-${randomUUID().slice(0, 6)}`.toUpperCase();
  const token = randomUUID() + randomUUID();
  const quote = await supabase
    .from("qs_quotes")
    .insert({
      organization_id: org.id,
      customer_id: customer.data.id,
      quote_number: quoteNumber,
      title: description.slice(0, 120),
      subtotal_cents: cents,
      total_cents: cents,
      currency: org.currency,
      created_by: user.id,
      public_token_hash: createHash("sha256").update(token).digest("hex"), // the raw token is never stored
    })
    .select("id")
    .single();
  const item = quote.error
    ? quote
    : await supabase
        .from("qs_quote_items")
        .insert({ quote_id: quote.data.id, description, unit_price_cents: cents, line_total_cents: cents });

  if (item.error) {
    console.error("quote_create_failed", item.error);
    if (quote.data) await supabase.from("qs_quotes").delete().eq("id", quote.data.id);
    await supabase.from("qs_customers").delete().eq("id", customer.data.id);
    return fail("We couldn't create the quote. Nothing was saved. Please try again.", 500);
  }
  return NextResponse.json({ quoteNumber, total: money(cents, org.currency), url: new URL(`/q/${token}`, req.url).href });
}

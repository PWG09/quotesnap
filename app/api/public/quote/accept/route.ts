import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const token = String(form?.get("token") ?? "");
  if (!/^[0-9a-f-]{72}$/.test(token)) return NextResponse.json({ error: "Invalid quote link." }, { status: 400 });

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("qs_accept_public_quote", { p_token: token });
  if (error) console.error("quote_accept_failed", error);

  const back = new URL(`/q/${token}`, req.url);
  if (error || data !== true) back.searchParams.set("error", "1");
  return NextResponse.redirect(back, 303);
}

import { NextResponse } from "next/server";
import { getUser } from "@/lib/session";

const slugify = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 60).replace(/^-+|-+$/g, "");

export async function POST(request: Request) {
  const { supabase, user } = await getUser();
  if (!user) return NextResponse.json({ error: "You must be signed in." }, { status: 401 });

  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const slug = slugify(name);
  if (!slug || name.length > 120) {
    return NextResponse.json({ error: "Enter a valid business name." }, { status: 400 });
  }

  const existing = await supabase.from("qs_organization_members").select("organization_id").eq("user_id", user.id).limit(1);
  if (existing.data?.length) return NextResponse.json({ ok: true });

  const { error } = existing.error
    ? existing
    : await supabase.from("qs_organizations").insert({ owner_id: user.id, name, slug });
  if (error?.code === "23505") {
    return NextResponse.json({ error: "That business name is already in use. Try a more specific name." }, { status: 409 });
  }
  if (error) {
    console.error("onboarding_failed", error);
    return NextResponse.json({ error: "We couldn't create your workspace. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}

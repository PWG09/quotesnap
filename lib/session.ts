import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Org = {
  id: string;
  name: string;
  slug: string;
  currency: string;
  plan: string;
  subscription_status: string;
};

/** The signed-in user, looked up once per request and shared by the layout and the page. */
export const getUser = cache(async () => {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return { supabase, user };
});

/** The workspace for a dashboard page. Redirects when the visitor is signed out or has not set one up. */
export const requireWorkspace = cache(async () => {
  const { supabase, user } = await getUser();
  if (!user) redirect("/login");

  const { data, error } = await supabase
    .from("qs_organization_members")
    .select("role, org:qs_organizations(id, name, slug, currency, plan, subscription_status)")
    .eq("user_id", user.id)
    .order("created_at")
    .limit(1)
    .maybeSingle<{ role: string; org: Org }>();
  if (error) throw error;
  if (!data) redirect("/onboarding");

  return { supabase, user, role: data.role, org: data.org };
});

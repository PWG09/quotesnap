import Link from "next/link";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/session";

const LINKS = [
  ["/dashboard", "Overview"],
  ["/dashboard/quotes/new", "New quote"],
  ["/dashboard/customers", "Customers"],
  ["/dashboard/services", "Services"],
  ["/dashboard/analytics", "Analytics"],
  ["/dashboard/billing", "Billing"],
  ["/dashboard/settings", "Settings"],
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = await getUser();
  if (!user) redirect("/login");

  return (
    <div className="dashboard">
      <aside className="side">
        <Link href="/dashboard" className="logo">QuoteSnap</Link>
        <nav className="side-nav" aria-label="Dashboard">
          {LINKS.map(([href, label]) => <Link href={href} key={href}>{label}</Link>)}
        </nav>
        <div className="side-user">{user.email}</div>
        <form action="/auth/signout" method="post"><button className="side-signout">Sign out</button></form>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}

import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="container nav">
      <Link href="/" className="logo">QuoteSnap</Link>
      <nav className="navlinks" aria-label="Main">
        <Link href="/features">Features</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/tools">Free tools</Link>
        <Link href="/login">Sign in</Link>
        <Link href="/signup" className="btn primary">Get started</Link>
      </nav>
    </header>
  );
}

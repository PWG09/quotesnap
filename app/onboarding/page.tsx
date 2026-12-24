"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { post } from "@/lib/client";

export default function Onboarding() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const result = await post("/api/onboarding", { name: new FormData(event.currentTarget).get("name") });
    if (!result.error) return router.replace("/dashboard");
    setError(result.error);
    setLoading(false);
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="logo">QuoteSnap</div>
        <h1>Set up your business</h1>
        <p className="muted">This is the workspace where your customers, services and quotes will live.</p>
        <form onSubmit={submit} className="stack">
          <label>Business name<input className="input" name="name" autoComplete="organization" required maxLength={120} placeholder="Acme Services" /></label>
          {error && <div className="error" role="alert">{error}</div>}
          <button className="btn primary" disabled={loading}>{loading ? "Setting up…" : "Continue to dashboard"}</button>
        </form>
      </div>
    </main>
  );
}

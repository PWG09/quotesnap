"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { type FormEvent, useState } from "react";
import { authMessage } from "@/lib/auth-errors";
import { createClient } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const linkFailed = useSearchParams().has("error");
  const [error, setError] = useState(linkFailed ? "That email link is invalid or has expired. Sign in, or create your account again." : "");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError("");
    setLoading(true);
    const { error } = await createClient().auth.signInWithPassword({
      email: String(form.get("email")).trim(),
      password: String(form.get("password")),
    });
    if (!error) {
      router.replace("/dashboard");
      return router.refresh();
    }
    setError(authMessage(error));
    setLoading(false);
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <Link href="/" className="logo">QuoteSnap</Link>
        <h1>Welcome back</h1>
        <p className="muted">Sign in to manage your quotes.</p>
        <form onSubmit={submit} className="stack">
          <label>Email<input className="input" name="email" type="email" autoComplete="email" required /></label>
          <label>Password<input className="input" name="password" type="password" autoComplete="current-password" required /></label>
          {error && <div className="error" role="alert">{error}</div>}
          <button className="btn primary" disabled={loading}>{loading ? "Signing in…" : "Sign in"}</button>
        </form>
        <p className="muted">Don&apos;t have an account? <Link href="/signup" className="link">Create one</Link></p>
      </div>
    </main>
  );
}

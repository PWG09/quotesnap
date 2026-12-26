"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { authMessage } from "@/lib/auth-errors";
import { createClient } from "@/lib/supabase/client";

const redirectTo = () => `${window.location.origin}/auth/callback?next=/onboarding`;

export function SignupForm() {
  const router = useRouter();
  const [sentTo, setSentTo] = useState(""); // set once the verification email is on its way
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).trim();
    const password = String(form.get("password"));
    if (password !== form.get("confirm")) return setError("Passwords do not match.");

    setError("");
    setLoading(true);
    const { data, error } = await createClient().auth.signUp({ email, password, options: { emailRedirectTo: redirectTo() } });
    if (data.session) return router.replace("/onboarding");
    if (error) setError(authMessage(error));
    else setSentTo(email);
    setLoading(false);
  }

  async function resend() {
    setError("");
    setLoading(true);
    const { error } = await createClient().auth.resend({ type: "signup", email: sentTo, options: { emailRedirectTo: redirectTo() } });
    if (error) setError(authMessage(error));
    setLoading(false);
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <Link href="/" className="logo">QuoteSnap</Link>
        <h1>{sentTo ? "Check your email" : "Create your account"}</h1>
        {sentTo ? (
          <div className="stack">
            <div className="success" role="status">We sent a verification link to {sentTo}. Check your inbox and spam folder.</div>
            {error && <div className="error" role="alert">{error}</div>}
            <button className="btn secondary" disabled={loading} onClick={resend}>{loading ? "Sending…" : "Resend email"}</button>
          </div>
        ) : (
          <form onSubmit={submit} className="stack">
            <label>Email<input className="input" name="email" type="email" autoComplete="email" required /></label>
            <label>Password (8 characters or more)<input className="input" name="password" type="password" autoComplete="new-password" minLength={8} required /></label>
            <label>Confirm password<input className="input" name="confirm" type="password" autoComplete="new-password" minLength={8} required /></label>
            {error && <div className="error" role="alert">{error}</div>}
            <button className="btn primary" disabled={loading}>{loading ? "Creating account…" : "Create account"}</button>
          </form>
        )}
        <p className="muted">Already have an account? <Link href="/login" className="link">Sign in</Link></p>
      </div>
    </main>
  );
}

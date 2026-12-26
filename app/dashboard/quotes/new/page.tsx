"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { post } from "@/lib/client";

type Created = { quoteNumber: string; total: string; url: string };

export default function NewQuote() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Created>();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setError("");
    setResult(undefined);
    setLoading(true);
    const { data, error } = await post<Created>("/api/quote", Object.fromEntries(new FormData(form)));
    if (data) {
      setResult(data);
      form.reset(); // stops the same quote being sent twice by accident
    } else setError(error ?? "");
    setLoading(false);
  }

  return (
    <>
      <div className="page-head">
        <div><h1>Create quote</h1><p className="muted">Describe the job, set the price, then share the link.</p></div>
        <Link href="/dashboard" className="btn secondary">Back</Link>
      </div>
      <div className="card form-card">
        <form onSubmit={submit} className="stack">
          <label>Customer name<input className="input" name="customerName" maxLength={160} required placeholder="Jane Smith" /></label>
          <label>What are you quoting?<textarea className="input" name="description" rows={6} maxLength={5000} required placeholder="Describe the work and what is included." /></label>
          <label>Total price<input className="input" name="price" inputMode="decimal" type="number" min="0" max="100000000" step="0.01" required placeholder="500.00" /></label>
          {error && <div className="error" role="alert">{error}</div>}
          <button className="btn primary" disabled={loading}>{loading ? "Creating…" : "Create quote"}</button>
        </form>
        {result && (
          <div className="success result" role="status">
            <h2>Quote created</h2>
            <p>{result.quoteNumber} · {result.total}</p>
            <p>Copy this link for your customer now. It is shown only once:</p>
            <a className="link break" href={result.url} target="_blank" rel="noopener noreferrer">{result.url}</a>
          </div>
        )}
      </div>
    </>
  );
}

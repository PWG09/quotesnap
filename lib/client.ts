/** Posts JSON to our API and always returns either data or a message that can be shown to the user. */
export async function post<T>(url: string, body: unknown): Promise<{ data?: T; error?: string }> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => null);
    return res.ok ? { data } : { error: data?.error ?? "Something went wrong. Please try again." };
  } catch {
    return { error: "Connection problem. Check your internet and try again." };
  }
}

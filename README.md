# QuoteSnap

Professional quotes for small service businesses. Next.js App Router + Supabase (Auth, Postgres, RLS) on Vercel.

## Setup

1. Create a Supabase project and run `supabase/schema.sql` in the SQL editor. It is safe to run again.
2. In Supabase Auth, add `https://<your-domain>/auth/callback` to the redirect URLs.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (see `.env.example`).
4. `npm ci && npm run dev`

## Checks

```bash
npm run typecheck
npm run build
```

## Not built yet

Online billing (Stripe), analytics, editing services and customers. Plan limits on the pricing page are not enforced yet.

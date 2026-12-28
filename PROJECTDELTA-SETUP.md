# ProjectDelta setup and deployment

## 1. Run locally
Requires Node.js 20.9 or newer.

```bash
npm ci
cp .env.example .env.local   # skip if you already have .env.local; keep yours
npm run dev
```

## 2. Environment variables

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your live address, e.g. `https://example.com` (no trailing slash) |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://fedaboqkaxpvqdkqvaxt.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your publishable (anon) key |
| `SUPABASE_SERVICE_ROLE_KEY` | Secret key. Server only. Never add a `NEXT_PUBLIC_` prefix |
| `PROJECTDELTA_ADMIN_EMAIL` | Email of your Supabase admin user |

`NEXT_PUBLIC_*` values are fixed at build time: rebuild after changing one.

## 3. Check the database (read-only)
1. Back up or note your current policies.
2. Run the queries in `supabase/diagnostics.sql` one at a time and review the results.
3. Locally: `node --env-file=.env.local scripts/smoke-test.mjs`
4. Optional, after review: `supabase/proposed-rls-hardening.sql`.

## 4. Deploy to Vercel
1. Push the project to a private Git repository (`.env*` files are ignored).
2. In Vercel: **Add New > Project**, import the repository. Framework: Next.js; leave build settings at their defaults.
3. Add the five variables above for Production, then **Deploy**.
4. **Settings > Domains**: add your domain, set `NEXT_PUBLIC_SITE_URL` to it, and redeploy.
5. Run `node --env-file=.env.local scripts/smoke-test.mjs https://your-domain`

Other Node hosts: `npm ci && npm run build && npm start` behind HTTPS. The rate limiter trusts
`x-real-ip` / `x-forwarded-for`, so your proxy must set these itself.

## 5. After deploying, check by hand
- Submit the contact and quote forms once; confirm both appear in `/admin`.
- Sign in, create a draft project, publish it, view it, then delete that test record.
- In Supabase Auth: disable public sign-ups and use a strong admin password.

## Known limits
- Admin sessions last one hour, then you sign in again.
- Rate limits are per server instance. Add a host firewall rule or CAPTCHA if spam appears.
- No email notification is sent for new submissions; check the dashboard.
- Images are not uploaded from the dashboard; use `/public` or Supabase Storage.

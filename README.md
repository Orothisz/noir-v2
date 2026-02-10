# noir-v3

Feature-complete rebuild focused on parity with original Noir site while retaining v2 architecture clarity.

## Included
- Restored user routes: `/`, `/assistance`, `/register`, `/legal`, `/admin`, `/adminv1`, `/login`, `/signup`, `/verified`, `/403`, `/best-mun-delhi-faridabad`, `/committees`
- Restored compatibility APIs: `/api/ask`, `/api/register`, `/api/inquiry`, `/api/admin-stats`, `/api/adm`, `/api/adm-kpi`, `/api/daprivate`, `/api/delcount`, `/api/turnstile-verify`
- Assistance experience parity: chat + rubric + committee briefs
- Home “Talk to us” experience restored

## Scripts
- `npm run dev`
- `npm run build`
- `npm run check:parity`

## Environment variables
Set in Vercel project:
- `REGISTER_API_URL`
- `REGISTER_API_KEY` (optional)
- `ASSISTANCE_API_URL`
- `DAPRIVATE_API_URL` (or `DAPRIVATE_TARGET`)
- `DELCOUNT_JSON_URL` (or `DELCOUNT_TARGET`)
- `ADMIN_STATS_URL` (optional fallback)
- `DEEPSEEK_API_KEY` (optional for `/api/ask` AI mode)
- `DEEPSEEK_MODEL` (optional)
- `CF_TURNSTILE_SECRET` (required for turnstile verification)
- `ALLOWED_ORIGINS` / `ALLOWED_ORIGIN` (recommended)

## Audit
See `docs/FEATURE_PARITY.md`.

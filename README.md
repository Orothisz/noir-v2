# noir-v3-pro

Premium parity rebuild in a **separate project** (does not modify original repo).

## Goals met
- Full feature parity with original critical flows
- Upgraded UX quality and motion polish
- Proper admin dashboard including website content/settings editor

## Key experiences
- Home: restored `Talk to us` quick-chat widget
- Assistance: Chat + Rubric + Committee briefs
- Register: robust payload mapping for Apps Script/Sheets proxies
- Admin: overview (stats/KPI), message feed, CMS editor

## Admin CMS
- Public content read: `GET /api/site-content`
- Secure content edit: `GET/PUT /api/admin-content`
- Requires env: `ADMIN_DASHBOARD_TOKEN`
- Uses `data/site-content.json` as store (replace with persistent upstream in production)

## Scripts
- `npm run dev`
- `npm run check:parity`
- `npm run lint`
- `npm run build`

## Env variables
- `REGISTER_API_URL`
- `REGISTER_API_KEY` (optional)
- `ASSISTANCE_API_URL`
- `DAPRIVATE_API_URL` or `DAPRIVATE_TARGET`
- `DELCOUNT_JSON_URL` or `DELCOUNT_TARGET`
- `CF_TURNSTILE_SECRET`
- `ALLOWED_ORIGINS` / `ALLOWED_ORIGIN`
- `DEEPSEEK_API_KEY` (optional)
- `DEEPSEEK_MODEL` (optional)
- `ADMIN_DASHBOARD_TOKEN` (required for CMS editing)

See `docs/FEATURE_PARITY.md`.

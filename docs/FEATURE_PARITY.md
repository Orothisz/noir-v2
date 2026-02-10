# Noir v3 Pro — Feature Parity & Upgrade Matrix

Audit sources:
- Original (source of truth): `tmp_audit/site/halla-main-2`
- v2 baseline: `noir-v2`
- v3 pro rebuild: `noir-v3-pro`

## Route parity

- ✅ `/`
- ✅ `/assistance`
- ✅ `/register`
- ✅ `/legal`
- ✅ `/admin`
- ✅ `/adminv1`
- ✅ `/login`
- ✅ `/signup`
- ✅ `/verified`
- ✅ `/403`
- ✅ `/best-mun-delhi-faridabad`
- ✅ `/committees`

## API parity

Original-compatible APIs restored:
- ✅ `/api/ask`
- ✅ `/api/register`
- ✅ `/api/inquiry`
- ✅ `/api/admin-stats`
- ✅ `/api/adm`
- ✅ `/api/adm-kpi`
- ✅ `/api/daprivate`
- ✅ `/api/delcount`
- ✅ `/api/turnstile-verify`

v3 pro additions:
- ✅ `/api/site-content` (public content read)
- ✅ `/api/admin-content` (token-protected CMS write)

## Product capability parity + upgrades

- ✅ Home "Talk to us" chat experience restored
- ✅ Assistance flow restored (chat + rubric + committee briefs)
- ✅ Registration flow expanded and proxy-compatible
- ✅ Admin metrics + message feed compatibility
- ✅ New proper admin CMS for editing website content/settings
- ✅ Motion polish upgraded using `framer-motion`
- ✅ Reduced-motion accessibility safeguards (`prefers-reduced-motion`)

## Review passes completed

1. **Parity pass**: route + API + feature token checks via `npm run check:parity` ✅
2. **Build pass**: production build via `npm run build` ✅
3. **Lint pass**: static quality pass via `npm run lint` ✅

## Known deployment caveats

- Serverless local-file writes (`/api/admin-content`) require persistent storage integration for durable production CMS behavior.
- Recommended production wiring: Apps Script / DB / KV store via env-backed endpoint.

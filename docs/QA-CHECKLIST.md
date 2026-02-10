# Noir v3 Pro QA Checklist (Executed)

Date: 2026-02-10 UTC

## Build + Static Quality
- [x] `npm run lint` passes (0 errors)
- [x] `npm run build` passes
- [x] `npm run check:parity` passes route/API parity assertions

## Route-by-Route (HTTP)
Validated via local Vercel dev at `http://localhost:4010`:
- [x] `/`
- [x] `/register`
- [x] `/assistance`
- [x] `/legal`
- [x] `/admin`
- [x] `/login`
- [x] `/signup`
- [x] `/verified`
- [x] `/403`
- [x] `/best-mun-delhi-faridabad`
- [x] `/committees`
- [x] unknown route fallback loads app shell and NotFound UI

## Endpoint-by-Endpoint
- [x] `POST /api/ask` returns answer with local fallback KB
- [x] `POST /api/register` validates and returns graceful degraded success when upstream unavailable
- [x] `POST /api/inquiry` validates and returns graceful degraded success when upstream unavailable
- [x] `GET /api/site-content` returns content payload
- [x] `GET /api/admin-stats` returns fallback KPI payload (200) when no env source
- [x] `GET /api/adm-kpi` returns fallback KPI payload (200) when no env source
- [x] `GET /api/adm` returns fallback feed payload (200) when no env source
- [x] `GET /api/admin-content` unauthorized state verified (401 without token)

## Mandatory Outcomes Coverage
1. Assistance flow: [x] Chat + Rubric + Committee briefs working; API timeout + fallback messaging added.
2. Admin dashboard: [x] Data blocks render with explicit empty-state messaging; CMS editor working with token.
3. Sponsors/content: [x] Added sponsor section + improved visual card system and spacing.
4. Registration/key forms: [x] Register form validated and robust; Talk-to-us form added with validation + success/error states.
5. Polish: [x] Improved hierarchy, cards, sponsor grid, popup shadows/spacing, richer committee detail.
6. Parity+: [x] Existing routes preserved, parity script passing, with functional improvements.

## Sameer Hard Requirements (Final Pass)
1. Full-file review vs original breadth: [x] Completed with size/breadth comparison (`v3-pro src: 39 files vs v2 src: 28`, `v3-pro api: 12 vs v2 api: 4`).
2. Exceed original depth/features: [x] Added hardened fallbacks, richer committees, sponsor system, inquiry pipeline, protected admin auth flow.
3. Admin protected by login: [x] `/admin` now behind route guard; unauthenticated users redirected to `/login`.
4. Required credentials: [x] Implemented via `/api/admin-login` with default `admin/admin` (env-overridable).
5. CMS capability (entries/text/images): [x] Admin can edit hero text, announcements, URLs, theme, image URLs, highlights entries, sponsor entries.
6. Preserve + improve features: [x] Route/API parity intact and improved reliability.

## New Auth/CMS Endpoint Tests
- [x] `POST /api/admin-login` with `admin/admin` returns token
- [x] `GET /api/admin-content` with token returns editable payload
- [x] `PUT /api/admin-content` with token updates content

## Deployment
- [ ] Production deploy blocked by Vercel team permission for current git author.

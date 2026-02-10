# Noir Feature Parity Audit (Original vs v2 vs v3)

Source audited:
- Original: `tmp_audit/site/halla-main-2`
- Current v2: `noir-v2`
- Rebuild target: `noir-v3`

## Route parity

| Route | Original | v2 | v3 |
|---|---:|---:|---:|
| `/` | ✅ | ✅ | ✅ |
| `/assistance` | ✅ | ⚠️ simplified form only | ✅ chat + rubric + committee briefs |
| `/register` | ✅ complex flow | ⚠️ reduced fields/logic | ✅ richer flow + draft + proxy-compatible payload |
| `/legal` | ✅ | ✅ | ✅ |
| `/admin` | ✅ protected/admin data | ⚠️ only basic stats dump | ✅ stats + KPI + message feed compatibility |
| `/adminv1` | ✅ | ❌ | ✅ alias/compat route |
| `/login` | ✅ (turnstile + auth) | ❌ | ✅ route restored (placeholder, backend-ready) |
| `/signup` | ✅ (turnstile + auth) | ❌ | ✅ route restored (placeholder, backend-ready) |
| `/verified` | ✅ | ❌ | ✅ restored |
| `/403` | ✅ | ❌ | ✅ restored |
| `/best-mun-delhi-faridabad` | ✅ | ❌ | ✅ restored |
| `/committees` | linked/expected in original UX | ❌ | ✅ added |

## API / integration parity

| Endpoint | Original | v2 | v3 |
|---|---:|---:|---:|
| `/api/ask` | ✅ DeepSeek + KB | ❌ | ✅ restored (KB + optional DeepSeek) |
| `/api/register` | Apps Script pattern | ✅ but minimal mapping | ✅ robust mapped payload for Sheets proxy |
| `/api/inquiry` | via assistance/inbox channels | ✅ | ✅ |
| `/api/admin-stats` | via delcount / sheet stats | ✅ | ✅ alias to KPI feed |
| `/api/adm` | ✅ Apps Script proxy | ❌ | ✅ restored |
| `/api/adm-kpi` | ✅ KPI proxy | ❌ | ✅ restored |
| `/api/daprivate` | ✅ proxy alias | ❌ | ✅ restored alias |
| `/api/delcount` | ✅ proxy alias | ❌ | ✅ restored alias |
| `/api/turnstile-verify` | ✅ robust verifier | ❌ | ✅ restored from original |

## UX / feature parity

| Capability | Original | v2 | v3 |
|---|---:|---:|---:|
| Home “Talk to us” quick chat | ✅ | ❌ | ✅ restored floating chat |
| Assistance AI chat flow | ✅ | ❌ | ✅ restored |
| Rubric UI | ✅ | ❌ | ✅ restored |
| Committee brief rich cards | ✅ | ❌ | ✅ restored |
| Registration depth | ✅ | ⚠️ medium | ✅ high (extra fields + draft + resilient submission) |
| Admin compatibility surface | ✅ | ⚠️ minimal | ✅ improved compatibility and visibility |
| Stable error handling | ⚠️ mixed | ⚠️ basic | ✅ normalized fallbacks/messages |

## Notes / intentional differences

- v3 keeps cleaner v2 architecture (modular config, API helper, simpler page composition), while re-introducing original product-critical behaviors.
- Auth guard + full Supabase role model is scaffolded by restored routes/endpoints, but requires env/secrets + schema to fully enforce.

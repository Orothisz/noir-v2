# Noir v2

A rebuilt, cleaner Noir MUN site with modular React architecture, improved form UX, stronger API wrappers, security checks on serverless endpoints, and better SEO defaults.

## Stack
- Vite + React + React Router
- React Hook Form + Zod
- Vercel serverless functions (`/api/*`)

## Pages
- `/` Home
- `/register`
- `/assistance`
- `/legal`
- `/admin` (light stats path)

## Improvements
- Modular structure: `config/`, `lib/`, `components/`, `pages/`, `api/`
- Asset cleanup: moved from typo `assests` to `src/assets`
- Validation + draft autosave for registration
- Loading/success/error states for forms
- API layer wrapper with normalized error handling
- Security hardening in serverless endpoints:
  - method checks
  - origin allow list support (`ALLOWED_ORIGINS`)
  - minimal error leakage
- Performance:
  - route-level lazy loading
  - lean global CSS
  - `loading="lazy"` for non-critical images
- SEO:
  - tuned title/description
  - canonical + OG/Twitter tags
  - Event JSON-LD
  - robots + sitemap

## Environment Variables
Set these in Vercel:

- `REGISTER_API_URL` (required for register workflow)
- `REGISTER_API_KEY` (optional)
- `ASSISTANCE_API_URL` (required for assistance form)
- `ADMIN_STATS_URL` (optional)
- `ALLOWED_ORIGINS` (recommended)

Optional legacy support:
- `CF_TURNSTILE_SECRET`

See `.env.example`.

## Local
```bash
npm install
npm run dev
npm run build
```

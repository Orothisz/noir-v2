import { allowedMethods, originAllowed } from './_utils.js';

const fallbackKpi = {
  ok: true,
  degraded: true,
  source: 'local-fallback',
  totals: {
    registrations: 0,
    verified: 0,
    inquiries: 0,
  },
  note: 'Live KPI source not configured yet. Set DELCOUNT_JSON_URL for production data.',
};

export default async function handler(req, res) {
  if (!allowedMethods(['GET'])(req, res)) return;
  if (!originAllowed(req)) return res.status(403).json({ ok: false, error: 'Forbidden origin' });

  const target = process.env.DELCOUNT_JSON_URL || process.env.DELCOUNT_TARGET || process.env.ADMIN_STATS_URL;
  if (!target) return res.status(200).json(fallbackKpi);

  try {
    const r = await fetch(target);
    const text = await r.text();
    try {
      const parsed = JSON.parse(text);
      return res.status(r.ok ? 200 : 200).json(r.ok ? parsed : { ...fallbackKpi, upstreamStatus: r.status, upstream: parsed });
    } catch {
      return res.status(200).json(r.ok ? { ok: true, body: text } : { ...fallbackKpi, upstreamStatus: r.status });
    }
  } catch {
    return res.status(200).json({ ...fallbackKpi, note: 'Upstream unavailable. Showing fallback KPI data.' });
  }
}

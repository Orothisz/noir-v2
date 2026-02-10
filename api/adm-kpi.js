import { allowedMethods, originAllowed } from './_utils.js';

export default async function handler(req, res) {
  if (!allowedMethods(['GET'])(req, res)) return;
  if (!originAllowed(req)) return res.status(403).json({ ok: false, error: 'Forbidden origin' });

  const target = process.env.DELCOUNT_JSON_URL || process.env.DELCOUNT_TARGET || process.env.ADMIN_STATS_URL;
  if (!target) return res.status(500).json({ ok: false, error: 'DELCOUNT_JSON_URL missing' });

  try {
    const r = await fetch(target);
    const text = await r.text();
    try { return res.status(r.status).json(JSON.parse(text)); } catch { return res.status(r.status).json({ ok: r.ok, body: text }); }
  } catch {
    return res.status(502).json({ ok: false, error: 'Upstream unavailable' });
  }
}

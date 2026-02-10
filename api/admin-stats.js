import { allowedMethods, originAllowed } from './_utils.js';

export default async function handler(req, res) {
  if (!allowedMethods(['GET'])(req, res)) return;
  if (!originAllowed(req)) return res.status(403).json({ ok: false, error: 'Forbidden origin' });

  const target = process.env.ADMIN_STATS_URL;
  if (!target) return res.status(200).json({ ok: true, note: 'ADMIN_STATS_URL not configured', registrations: null });

  try {
    const r = await fetch(target);
    const data = await r.json().catch(() => ({}));
    return res.status(200).json({ ok: true, data });
  } catch {
    return res.status(502).json({ ok: false, error: 'Could not load admin stats' });
  }
}

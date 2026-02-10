import { allowedMethods, originAllowed } from './_utils.js';

export default async function handler(req, res) {
  if (!allowedMethods(['GET', 'POST'])(req, res)) return;
  if (!originAllowed(req)) return res.status(403).json({ ok: false, error: 'Forbidden origin' });

  const target = process.env.DAPRIVATE_API_URL || process.env.DAPRIVATE_TARGET;
  if (!target) return res.status(500).json({ ok: false, error: 'DAPRIVATE_API_URL missing' });

  try {
    const r = await fetch(target, {
      method: req.method,
      headers: { 'Content-Type': 'application/json' },
      body: req.method === 'POST' ? JSON.stringify(req.body || {}) : undefined,
    });
    const text = await r.text();
    try { return res.status(r.status).json(JSON.parse(text)); } catch { return res.status(r.status).json({ ok: r.ok, body: text }); }
  } catch {
    return res.status(502).json({ ok: false, error: 'Upstream unavailable' });
  }
}

import { allowedMethods, parseJson, originAllowed } from './_utils.js';

export default async function handler(req, res) {
  if (!allowedMethods(['POST'])(req, res)) return;
  if (!originAllowed(req)) return res.status(403).json({ ok: false, error: 'Forbidden origin' });

  const url = process.env.ASSISTANCE_API_URL || process.env.DAPRIVATE_API_URL;
  if (!url) return res.status(500).json({ ok: false, error: 'ASSISTANCE_API_URL missing' });
  const body = await parseJson(req);
  if (!body?.message) return res.status(400).json({ ok: false, error: 'Message is required' });

  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) return res.status(502).json({ ok: false, error: data.error || 'Upstream rejected request' });
    return res.status(200).json({ ok: true, data });
  } catch {
    return res.status(502).json({ ok: false, error: 'Upstream unavailable' });
  }
}

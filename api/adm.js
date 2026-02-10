import { allowedMethods, originAllowed, parseJson } from './_utils.js';

const fallbackFeed = {
  ok: true,
  degraded: true,
  rows: [],
  message: 'Live Talk-to-us backend not configured. New inquiry submissions are still captured by /api/inquiry fallback storage.',
};

export default async function handler(req, res) {
  if (!allowedMethods(['GET', 'POST'])(req, res)) return;
  if (!originAllowed(req)) return res.status(403).json({ ok: false, error: 'Forbidden origin' });

  const target = process.env.DAPRIVATE_API_URL || process.env.DAPRIVATE_TARGET;
  if (!target) return res.status(200).json(fallbackFeed);

  const body = req.method === 'POST' ? await parseJson(req) : undefined;

  try {
    const r = await fetch(target, {
      method: req.method,
      headers: { 'Content-Type': 'application/json' },
      body: req.method === 'POST' ? JSON.stringify(body || {}) : undefined,
    });
    const text = await r.text();
    try {
      const parsed = JSON.parse(text);
      if (!r.ok) return res.status(200).json({ ...fallbackFeed, upstreamStatus: r.status, upstream: parsed });
      return res.status(200).json(parsed);
    } catch {
      if (!r.ok) return res.status(200).json({ ...fallbackFeed, upstreamStatus: r.status });
      return res.status(200).json({ ok: true, body: text });
    }
  } catch {
    return res.status(200).json({ ...fallbackFeed, message: 'Upstream unavailable. Showing empty feed fallback.' });
  }
}

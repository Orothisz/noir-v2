import fs from 'node:fs/promises';
import path from 'node:path';
import { allowedMethods, parseJson, originAllowed } from './_utils.js';

const FALLBACK_FILE = path.join(process.cwd(), 'data', 'inquiries-fallback.json');

async function saveFallback(entry) {
  try {
    let rows = [];
    try {
      const raw = await fs.readFile(FALLBACK_FILE, 'utf8');
      rows = JSON.parse(raw);
      if (!Array.isArray(rows)) rows = [];
    } catch {}
    rows.unshift(entry);
    await fs.mkdir(path.dirname(FALLBACK_FILE), { recursive: true });
    await fs.writeFile(FALLBACK_FILE, JSON.stringify(rows.slice(0, 300), null, 2));
  } catch {}
}

export default async function handler(req, res) {
  if (!allowedMethods(['POST'])(req, res)) return;
  if (!originAllowed(req)) return res.status(403).json({ ok: false, error: 'Forbidden origin' });

  const body = await parseJson(req);
  if (!body?.name || !body?.email || !body?.message) {
    return res.status(400).json({ ok: false, error: 'name, email, and message are required' });
  }

  const entry = {
    timestamp: new Date().toISOString(),
    name: String(body.name).trim(),
    email: String(body.email).trim(),
    message: String(body.message).trim(),
  };

  const url = process.env.INQUIRY_API_URL || process.env.ASSISTANCE_API_URL || process.env.DAPRIVATE_API_URL;
  if (!url) {
    await saveFallback(entry);
    return res.status(200).json({ ok: true, degraded: true, message: 'Inquiry captured in local fallback store.' });
  }

  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      await saveFallback(entry);
      return res.status(200).json({ ok: true, degraded: true, message: data.error || 'Upstream unavailable; inquiry saved for manual processing.' });
    }
    return res.status(200).json({ ok: true, data });
  } catch {
    await saveFallback(entry);
    return res.status(200).json({ ok: true, degraded: true, message: 'Network issue; inquiry saved for manual processing.' });
  }
}

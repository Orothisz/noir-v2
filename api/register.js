import fs from 'node:fs/promises';
import path from 'node:path';
import { allowedMethods, parseJson, originAllowed } from './_utils.js';

const FALLBACK_FILE = path.join(process.cwd(), 'data', 'register-fallback.json');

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
    await fs.writeFile(FALLBACK_FILE, JSON.stringify(rows.slice(0, 500), null, 2));
  } catch {}
}

export default async function handler(req, res) {
  if (!allowedMethods(['POST'])(req, res)) return;
  if (!originAllowed(req)) return res.status(403).json({ ok: false, error: 'Forbidden origin' });

  const target = process.env.REGISTER_API_URL || process.env.DAPRIVATE_API_URL;
  const apiKey = process.env.REGISTER_API_KEY;

  const body = await parseJson(req);
  if (!body?.fullName || !body?.email) return res.status(400).json({ ok: false, error: 'Missing required fields' });

  const payload = {
    timestamp: new Date().toISOString(),
    full_name: body.fullName,
    email: body.email,
    whatsapp_number: body.whatsappNumber,
    phone: body.phone || '',
    institution: body.institution,
    grade: body.grade,
    mun_experience: body.munExperience,
    committee_pref1: body.committeePref1,
    committee_pref2: body.committeePref2,
    portfolio_pref1: body.portfolioPref1 || '',
    portfolio_pref2: body.portfolioPref2 || '',
    payment_proof_link: body.paymentProofLink || '',
    justification: body.justification || '',
  };

  if (!target) {
    await saveFallback(payload);
    return res.status(200).json({ ok: true, degraded: true, message: 'Registration captured in local fallback store.' });
  }

  const upstream = target + (apiKey ? `?api_key=${encodeURIComponent(apiKey)}` : '');

  try {
    const r = await fetch(upstream, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: new URLSearchParams({ data: JSON.stringify(payload) }).toString(),
    });
    const text = await r.text();
    let json = {};
    try { json = JSON.parse(text); } catch { json = { ok: r.ok, raw: text }; }
    if (!r.ok) {
      await saveFallback(payload);
      return res.status(200).json({ ok: true, degraded: true, message: json.error || 'Upstream failed; registration saved for manual processing.' });
    }
    return res.status(200).json({ ok: true, result: json?.result || json });
  } catch {
    await saveFallback(payload);
    return res.status(200).json({ ok: true, degraded: true, message: 'Network issue; registration saved for manual processing.' });
  }
}

import fs from 'node:fs/promises';
import path from 'node:path';

const FILE = path.join(process.cwd(), 'data', 'site-content.json');

const parseJson = async (req) => {
  if (req.body && typeof req.body === 'object') return req.body;
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (c) => (raw += c));
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch { resolve({}); }
    });
  });
};

function isAuthed(req) {
  const token = process.env.ADMIN_DASHBOARD_TOKEN || 'admin';
  const supplied = req.headers['x-admin-token'] || (req.headers.authorization || '').replace('Bearer ', '');
  return Boolean(supplied && supplied === token);
}

export default async function handler(req, res) {
  if (req.method === 'GET') {
    if (!isAuthed(req)) return res.status(401).json({ ok: false, error: 'Unauthorized' });
    try {
      const raw = await fs.readFile(FILE, 'utf8');
      return res.status(200).json({ ok: true, data: JSON.parse(raw) });
    } catch {
      return res.status(200).json({ ok: true, data: {}, message: 'No content file found yet. Save once to initialize.' });
    }
  }

  if (req.method === 'PUT') {
    if (!isAuthed(req)) return res.status(401).json({ ok: false, error: 'Unauthorized' });
    const body = await parseJson(req);
    if (!body || typeof body !== 'object') return res.status(400).json({ ok: false, error: 'Invalid body' });
    try {
      await fs.writeFile(FILE, JSON.stringify(body, null, 2));
      return res.status(200).json({ ok: true });
    } catch {
      return res.status(500).json({ ok: false, error: 'Cannot save content' });
    }
  }

  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}

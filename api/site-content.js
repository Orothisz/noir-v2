import fs from 'node:fs/promises';
import path from 'node:path';

const FILE = path.join(process.cwd(), 'data', 'site-content.json');

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ ok: false, error: 'Method not allowed' });
  try {
    const raw = await fs.readFile(FILE, 'utf8');
    return res.status(200).json({ ok: true, data: JSON.parse(raw) });
  } catch {
    return res.status(500).json({ ok: false, error: 'Cannot read site content' });
  }
}

const allowedMethods = (allowed) => (req, res) => {
  if (!allowed.includes(req.method)) {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return false;
  }
  return true;
};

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

const originAllowed = (req) => {
  const allow = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  if (!allow.length) return true;
  const origin = req.headers.origin || '';
  return allow.includes(origin);
};

export { allowedMethods, parseJson, originAllowed };

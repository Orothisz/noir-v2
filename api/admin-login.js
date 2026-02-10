import { allowedMethods, parseJson } from './_utils.js';

export default async function handler(req, res) {
  if (!allowedMethods(['POST'])(req, res)) return;

  const body = await parseJson(req);
  const username = body?.username || '';
  const password = body?.password || '';

  const expectedUser = process.env.ADMIN_USERNAME || 'admin';
  const expectedPass = process.env.ADMIN_PASSWORD || 'admin';
  const dashboardToken = process.env.ADMIN_DASHBOARD_TOKEN || 'admin';

  if (username !== expectedUser || password !== expectedPass) {
    return res.status(401).json({ ok: false, error: 'Invalid credentials' });
  }

  return res.status(200).json({ ok: true, username: expectedUser, token: dashboardToken });
}

const jsonHeaders = { 'Content-Type': 'application/json' };

export async function apiRequest(url, options = {}) {
  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? 12000;
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      ...options,
      signal: options.signal || controller.signal,
      headers: { ...jsonHeaders, ...(options.headers || {}) },
    });
    let data = null;
    try { data = await res.json(); } catch { data = { ok: false, error: 'Invalid server response' }; }
    if (!res.ok) throw new Error(data?.error || `Request failed (${res.status})`);
    return data;
  } catch (e) {
    if (e?.name === 'AbortError') throw new Error('Request timed out. Please retry.');
    throw e;
  } finally {
    clearTimeout(timeout);
  }
}

export const registerDelegate = (payload) => apiRequest('/api/register', { method: 'POST', body: JSON.stringify(payload) });
export const sendInquiry = (payload) => apiRequest('/api/inquiry', { method: 'POST', body: JSON.stringify(payload) });
export const getAdminStats = () => apiRequest('/api/admin-stats');
export const askAssistant = (payload) => apiRequest('/api/ask', { method: 'POST', body: JSON.stringify(payload) });
export const getAdminMessages = () => apiRequest('/api/adm');
export const getAdminKpi = () => apiRequest('/api/adm-kpi');

export const getAdminContent = (token) => apiRequest('/api/admin-content', { headers: { 'x-admin-token': token } });
export const updateAdminContent = (token, payload) => apiRequest('/api/admin-content', { method: 'PUT', headers: { 'x-admin-token': token }, body: JSON.stringify(payload) });

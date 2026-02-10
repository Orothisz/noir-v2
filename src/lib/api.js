const jsonHeaders = { 'Content-Type': 'application/json' };

export async function apiRequest(url, options = {}) {
  const res = await fetch(url, { ...options, headers: { ...jsonHeaders, ...(options.headers || {}) } });
  let data = null;
  try { data = await res.json(); } catch { data = { ok: false, error: 'Invalid server response' }; }
  if (!res.ok) throw new Error(data?.error || `Request failed (${res.status})`);
  return data;
}

export const registerDelegate = (payload) => apiRequest('/api/register', { method: 'POST', body: JSON.stringify(payload) });
export const sendInquiry = (payload) => apiRequest('/api/inquiry', { method: 'POST', body: JSON.stringify(payload) });
export const getAdminStats = () => apiRequest('/api/admin-stats');
export const askAssistant = (payload) => apiRequest('/api/ask', { method: 'POST', body: JSON.stringify(payload) });
export const getAdminMessages = () => apiRequest('/api/adm');
export const getAdminKpi = () => apiRequest('/api/adm-kpi');

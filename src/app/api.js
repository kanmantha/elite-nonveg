export const API_URL = import.meta.env.VITE_API_URL || '';

function getToken() { return localStorage.getItem('elite_erp_token'); }
export function setToken(token) { if (token) localStorage.setItem('elite_erp_token', token); else localStorage.removeItem('elite_erp_token'); }

export async function api(path, { method='GET', body, auth=true } = {}) {
  if (!API_URL) throw new Error('API_URL not configured');
  const headers = { 'Content-Type': 'application/json' };
  if (auth) { const t = getToken(); if (t) headers.Authorization = `Bearer ${t}`; }
  const res = await fetch(`${API_URL}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const data = await res.json().catch(()=> ({}));
  if (!res.ok) throw new Error(data.error || `Request failed: ${res.status}`);
  return data;
}

const AUTH_KEY = 'noir-admin-auth';

export function getAdminAuth() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function isAdminLoggedIn() {
  const auth = getAdminAuth();
  return Boolean(auth?.loggedIn && auth?.username === 'admin');
}

export function setAdminAuth(payload) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(payload));
}

export function clearAdminAuth() {
  localStorage.removeItem(AUTH_KEY);
}

export function getAdminToken() {
  const auth = getAdminAuth();
  return auth?.token || '';
}

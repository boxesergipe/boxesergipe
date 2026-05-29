// Simple admin auth — senha pré-definida
// Altere ADMIN_PASSWORD para a senha que desejar.
export const ADMIN_PASSWORD = "admin123";

const KEY = "cb_admin_auth";

export function isAdmin(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(KEY) === "1";
}

export function login(password: string): boolean {
  if (password === ADMIN_PASSWORD) {
    localStorage.setItem(KEY, "1");
    window.dispatchEvent(new Event("auth-change"));
    return true;
  }
  return false;
}

export function logout() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("auth-change"));
}

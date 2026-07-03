const API_BASE = `${import.meta.env.VITE_API_URL}:${import.meta.env.VITE_PORT}`;

// ─────────────────── Token Management ───────────────────

export function getToken(): string | null {
  return localStorage.getItem("token");
}

export function setToken(token: string): void {
  localStorage.setItem("token", token);
}

export function removeToken(): void {
  localStorage.removeItem("token");
}

// ─────────────────── User Data Management ───────────────

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  avatar: string | null;
  role: string;
}

export function getStoredUser(): AuthUser | null {
  const raw = localStorage.getItem("user");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setStoredUser(user: AuthUser): void {
  localStorage.setItem("user", JSON.stringify(user));
}

export function removeStoredUser(): void {
  localStorage.removeItem("user");
}

// ─────────────────── Auth API Calls ─────────────────────

interface AuthResponse {
  user: AuthUser;
  token: string;
}

export async function loginApi(
  email: string,
  password: string
): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.error || "Login failed");
  }

  return response.json();
}

export async function registerApi(
  email: string,
  password: string,
  name?: string
): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, name }),
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.error || "Registration failed");
  }

  return response.json();
}

export function logout(): void {
  removeToken();
  removeStoredUser();
}

// ─────────────────── Authenticated Fetch ────────────────

/**
 * A fetch wrapper that automatically attaches the Bearer token.
 * If the token is expired/invalid (401), it logs the user out.
 */
export async function authFetch(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = getToken();

  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${url}`, {
    ...options,
    headers,
  });

  // If the server returns 401, the token is expired/invalid
  if (response.status === 401) {
    logout();
    window.location.reload();
  }

  return response;
}

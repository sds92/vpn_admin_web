const API = import.meta.env.VITE_API_URL || "/api";

export function getToken(): string | null {
  return localStorage.getItem("admin_token");
}

export function setToken(token: string) {
  localStorage.setItem("admin_token", token);
}

export function clearToken() {
  localStorage.removeItem("admin_token");
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API}${path}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || "Request failed");
  }
  return res.json();
}

export const api = {
  login: (email: string, password: string) =>
    request<{ access_token: string }>("/admin/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  dashboard: () => request<DashboardStats>("/admin/dashboard"),
  users: (skip = 0) => request<{ items: User[]; total: number }>(`/admin/users?skip=${skip}`),
  createUser: (data: Partial<User>) =>
    request<User>("/admin/users", { method: "POST", body: JSON.stringify(data) }),
  nodes: () => request<Node[]>("/admin/nodes"),
  createNode: (data: Partial<Node>) =>
    request<Node>("/admin/nodes", { method: "POST", body: JSON.stringify(data) }),
  plans: () => request<Plan[]>("/admin/plans"),
};

export interface DashboardStats {
  total_users: number;
  active_subscriptions: number;
  total_nodes: number;
  active_nodes: number;
  total_traffic_tb: number;
  revenue_month_rub: number;
}

export interface User {
  id: string;
  email: string | null;
  telegram_id: number | null;
  username: string | null;
  vless_uuid: string;
  status: string;
  traffic_used_bytes: number;
  traffic_limit_bytes: number | null;
  created_at: string;
}

export interface Node {
  id: string;
  name: string;
  country: string;
  host: string;
  port: number;
  protocol: string;
  status: string;
  health_score: number;
  current_users: number;
  max_users: number;
  reality_dest: string;
}

export interface Plan {
  id: string;
  name: string;
  price_rub: number;
  duration_days: number;
  traffic_limit_gb: number | null;
  is_active: boolean;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
  return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
}

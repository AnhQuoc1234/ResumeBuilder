// Thin API client for the shared REST API (served via CloudFront /v1/*).
// Auth header is empty in Phase 1 and carries the Cognito JWT from Phase 2 on.

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/v1';

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  });
  if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
  return res.json() as Promise<T>;
}

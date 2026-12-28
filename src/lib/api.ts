const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

// JSON request against NEXT_PUBLIC_API_URL; throws on a non-2xx response.
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (typeof init.body === "string" && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const response = await fetch(`${BASE_URL}${path}`, { credentials: "include", ...init, headers });
  if (!response.ok) throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  return (response.status === 204 ? undefined : await response.json()) as T;
}

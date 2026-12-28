import "server-only";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function supabaseConfig() {
  if (!url || !anonKey || !serviceKey) throw new Error("Supabase environment variables are not configured.");
  return { url: url.replace(/\/$/, ""), anonKey, serviceKey };
}

export async function supabaseInsert(table: string, row: Record<string, unknown>) {
  const { url, serviceKey } = supabaseConfig();
  const response = await fetch(`${url}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(row),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Database insert failed (${response.status}).`);
}

export async function supabaseAdminRequest(table: string, method: string, body?: unknown, query = "") {
  const { url, serviceKey } = supabaseConfig();
  const response = await fetch(`${url}/rest/v1/${table}${query}`, {
    method,
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    cache: "no-store",
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.message ?? `Database request failed (${response.status}).`);
  return data;
}

export async function verifyAdminToken(token: string) {
  const { url, anonKey } = supabaseConfig();
  const response = await fetch(`${url}/auth/v1/user`, {
    headers: { apikey: anonKey, Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!response.ok) return false;
  const user = await response.json();
  return user?.app_metadata?.role === "admin";
}

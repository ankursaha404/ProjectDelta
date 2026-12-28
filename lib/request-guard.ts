import "server-only";
import { NextResponse } from "next/server";

// In-memory, so limits apply per server instance. For strict limits across
// serverless instances, add a host firewall rule or a shared store.
const hits = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(request: Request, bucket: string, limit: number, windowMs = 10 * 60_000) {
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);

  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }
  entry.count += 1;
  if (entry.count <= limit) return null;
  return NextResponse.json(
    { success: false, message: "Too many attempts. Please wait a few minutes and try again." },
    { status: 429, headers: { "Retry-After": String(Math.ceil((entry.resetAt - now) / 1000)) } },
  );
}

/** Parse a JSON object body; anything else (null, array, invalid JSON) returns null. */
export async function readJsonObject(request: Request): Promise<Record<string, unknown> | null> {
  const body: unknown = await request.json().catch(() => null);
  return body && typeof body === "object" && !Array.isArray(body) ? (body as Record<string, unknown>) : null;
}

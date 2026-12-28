import { NextResponse } from "next/server";
import { rateLimit, readJsonObject } from "@/lib/request-guard";
import { supabaseConfig } from "@/lib/supabase";

export async function POST(request: Request) {
  const limited = rateLimit(request, "login", 10);
  if (limited) return limited;

  const body = await readJsonObject(request);
  const username = typeof body?.username === "string" ? body.username.trim() : "";
  const password = body?.password;
  // "admin" maps to the configured address; an email address is also accepted.
  const email = username === "admin" ? process.env.PROJECTDELTA_ADMIN_EMAIL : username.includes("@") ? username : body?.email;
  if (!username && typeof email !== "string") return NextResponse.json({ message: "Username and password are required." }, { status: 400 });
  if (typeof password !== "string" || !password) return NextResponse.json({ message: "Username and password are required." }, { status: 400 });

  const invalid = NextResponse.json({ message: "Invalid username or password." }, { status: 401 });
  if (typeof email !== "string") return invalid;

  try {
    const { url, anonKey } = supabaseConfig();
    const response = await fetch(`${url}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: anonKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });
    if (!response.ok) {
      console.error("[login] Supabase Auth rejected a sign-in", response.status);
      return invalid;
    }
    const data = await response.json();
    if (data?.user?.app_metadata?.role !== "admin") {
      return NextResponse.json({ message: "This account does not have admin access." }, { status: 403 });
    }
    const result = NextResponse.json({ success: true });
    result.cookies.set("pd_admin_token", data.access_token, {
      httpOnly: true, secure: process.env.NODE_ENV === "production",
      sameSite: "lax", path: "/", maxAge: Math.min(data.expires_in ?? 3600, 3600),
    });
    return result;
  } catch {
    return NextResponse.json({ message: "Authentication service is unavailable." }, { status: 503 });
  }
}

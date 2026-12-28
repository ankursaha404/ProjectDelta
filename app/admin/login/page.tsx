"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message ?? "Login failed");
      router.push("/admin");
    } catch (e) { setError(e instanceof Error ? e.message : "Login failed"); }
    finally { setBusy(false); }
  }
  return <main className="flex min-h-[75vh] items-center justify-center px-5 py-20">
    <form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8">
      <p className="text-xs uppercase tracking-[.2em] text-white/40">ProjectDelta</p>
      <h1 className="mt-3 text-3xl font-semibold">Admin sign in</h1>
      <p className="mt-2 text-sm text-white/50">Sign in with your authorized Supabase admin account.</p>
      <label htmlFor="admin-username" className="mt-8 block text-sm">Username or email</label>
      <input id="admin-username" autoComplete="username" required value={username} onChange={e=>setUsername(e.target.value)} className="mt-2 w-full rounded-lg border border-white/15 bg-black px-4 py-3 outline-none focus:border-white/50" />
      <label htmlFor="admin-password" className="mt-5 block text-sm">Password</label>
      <input id="admin-password" autoComplete="current-password" required type="password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 w-full rounded-lg border border-white/15 bg-black px-4 py-3 outline-none focus:border-white/50" />
      {error && <p role="alert" className="mt-4 text-sm text-red-300">{error}</p>}
      <button disabled={busy} className="mt-6 w-full rounded-full bg-white px-5 py-3 text-sm font-semibold text-black disabled:opacity-50">{busy ? "Signing in…" : "Sign in"}</button>
    </form>
  </main>;
}

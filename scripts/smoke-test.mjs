// Read-only checks against your real Supabase project (and optionally a running site).
// Uses only the publishable key. Sends GET requests; writes nothing.
//   node --env-file=.env.local scripts/smoke-test.mjs [https://your-site]
const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
if (!url || !key) throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");

let failures = 0;
const report = (ok, label, detail = "") => {
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${detail ? `  (${detail})` : ""}`);
};
const get = async (path) => {
  const res = await fetch(`${url}/rest/v1/${path}`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
  return { ok: res.ok, status: res.status, body: await res.json().catch(() => null) };
};

const publicQueries = {
  projects: "select=id,title,slug,summary,description,category,cover_image,image_url,live_url,featured,client,year,tags,service_ids,gallery,order_index,created_at&status=eq.published",
  services: "select=id,title,slug,short_description,description,icon,category,features,deliverables,process_steps,featured,order_index&status=eq.published",
  testimonials: "select=id,client_name,client_role,content,rating&published=eq.true",
  blog_posts: "select=id,title,slug,excerpt,content,cover_image,published_at,created_at&status=eq.published",
  site_content: "select=content_value&content_key=eq.home_hero",
};
for (const [table, query] of Object.entries(publicQueries)) {
  const r = await get(`${table}?${query}`);
  report(r.ok, `public read: ${table}`, r.ok ? `${r.body.length} rows` : r.body?.message ?? r.status);
}

for (const table of ["contact_messages", "quote_requests", "profiles"]) {
  const r = await get(`${table}?select=id&limit=1`);
  const hidden = [401, 403].includes(r.status) || (r.ok && r.body.length === 0);
  report(hidden, `private from anonymous visitors: ${table}`, `HTTP ${r.status}`);
}
for (const table of ["projects", "services", "blog_posts"]) {
  const r = await get(`${table}?select=id&status=neq.published`);
  report(r.ok && r.body.length === 0, `drafts hidden: ${table}`, r.ok ? `${r.body.length} visible` : r.status);
}

const site = process.argv[2]?.replace(/\/$/, "");
if (site) {
  for (const path of ["/", "/services", "/projects", "/about", "/blog", "/contact", "/quote", "/privacy", "/terms", "/admin/login", "/sitemap.xml", "/robots.txt", "/opengraph-image"]) {
    const res = await fetch(site + path);
    report(res.ok, `page ${path}`, `HTTP ${res.status}`);
  }
  const admin = await fetch(`${site}/api/admin/contact_messages`);
  report(admin.status === 401, "admin API rejects anonymous requests", `HTTP ${admin.status}`);
}
console.log(failures ? `\n${failures} check(s) failed.` : "\nAll checks passed.");
process.exit(failures ? 1 : 0);

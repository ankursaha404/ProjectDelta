
"use client";

import { useEffect, useState } from "react";

const resources = [
  ["contact_messages", "Contact messages"],
  ["quote_requests", "Quote requests"],
  ["projects", "Projects"],
  ["services", "Services"],
  ["testimonials", "Testimonials"],
  ["blog_posts", "Blog posts"],
  ["site_content", "Website content"],
] as const;

type Resource = typeof resources[number][0];
type AdminRow = Record<string, unknown>;

const quoteStatuses = [
  "new",
  "reviewing",
  "contacted",
  "completed",
] as const;

const contactStatuses = ["new", "read", "replied", "archived"] as const;

const sample = { title: "", slug: "", description: "", status: "draft", featured: false, order_index: 0 };

// Starting points that match the live database columns.
const templates: Partial<Record<Resource, AdminRow>> = {
  projects: { ...sample, summary: "", client: "", category: "web", year: new Date().getFullYear(), cover_image: null, cover_image_alt: "", live_url: null, tags: [], service_ids: [], gallery: [] },
  services: { ...sample, short_description: "", category: "development", icon: "code", features: [], deliverables: [], process_steps: [] },
  testimonials: { client_name: "", client_role: "", content: "", rating: null, published: false },
  blog_posts: { title: "", slug: "", excerpt: "", content: "", cover_image: null, status: "draft", published_at: null },
  site_content: { content_key: "home_hero", content_value: { eyebrow: "", title: "", description: "", primary_label: "Start a project", primary_href: "/contact", secondary_label: "View our work", secondary_href: "/projects" } },
};

const inbox = (resource: Resource) => resource === "contact_messages" || resource === "quote_requests";

/** fetch() that sends an expired or missing session back to the login page. */
async function adminFetch(input: string, init?: RequestInit) {
  const response = await fetch(input, init);
  if (response.status === 401) {
    // Full page load on purpose: it discards all admin data held in memory.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    location.href = "/admin/login";
    throw new Error("Your session has expired. Please sign in again.");
  }
  return response;
}

function displayValue(value: unknown) {
  if (value === null || value === undefined || value === "") {
    return "Not provided";
  }
  return String(value);
}

function formatDate(value: unknown) {
  if (!value) return "Not available";

  const date = new Date(String(value));

  if (Number.isNaN(date.getTime())) return String(value);

  return date.toLocaleString();
}

export default function AdminDashboard() {
  const [selected, setSelected] =
    useState<Resource>("contact_messages");

  const [rows, setRows] = useState<AdminRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [json, setJson] = useState("");
  const [editingId, setEditingId] =
    useState<string | number | null>(null);

  const [selectedRow, setSelectedRow] =
    useState<AdminRow | null>(null);

  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let stale = false; // ignore responses for a tab the user has already left

    adminFetch(`/api/admin/${selected}`)
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.message ?? "Could not load data");
        if (!stale) setRows(result.data ?? []);
      })
      .catch((e) => {
        if (!stale) setError(e instanceof Error ? e.message : "Could not load data");
      })
      .finally(() => {
        if (!stale) setLoading(false);
      });

    return () => {
      stale = true;
    };
  }, [selected, reload]);

  useEffect(() => {
    if (!selectedRow) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedRow(null);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedRow]);

  function load() {
    setLoading(true);
    setError("");
    setReload((n) => n + 1);
  }

  async function save() {
    setError("");

    try {
      const values = JSON.parse(json);

      const response = await adminFetch(`/api/admin/${selected}`, {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          editingId ? { id: editingId, ...values } : values
        ),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message ?? "Save failed");
      }

      setJson("");
      setEditingId(null);
      load();
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Invalid JSON or save failed"
      );
    }
  }

  async function remove(id: unknown) {
    if (!confirm("Delete this record permanently?")) return;

    try {
      const response = await adminFetch(
        `/api/admin/${selected}?id=${encodeURIComponent(String(id))}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.message ?? "Delete failed");
      }

      if (selectedRow?.id === id) {
        setSelectedRow(null);
      }

      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed");
    }
  }

  async function updateStatus(
    quote: AdminRow,
    status: string
  ) {
    setError("");
    setUpdatingStatus(true);

    try {
      const response = await adminFetch(`/api/admin/${selected}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: quote.id,
          status,
          ...(selected === "contact_messages" ? { is_read: status !== "new" } : {}),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message ?? "Status update failed");
      }

      setRows((previous) =>
        previous.map((row) =>
          row.id === quote.id ? { ...row, ...result.data?.[0], status } : row
        )
      );

      setSelectedRow((previous) =>
        previous?.id === quote.id
          ? { ...previous, status }
          : previous
      );
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Status update failed"
      );
    } finally {
      setUpdatingStatus(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    // Full page load on purpose: it discards all admin data held in memory.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    location.href = "/admin/login";
  }

  return (
    <main className="mx-auto min-h-[75vh] max-w-7xl px-5 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[.2em] text-white/40">
            ProjectDelta
          </p>
          <h1 className="mt-2 text-3xl font-semibold">
            Admin dashboard
          </h1>
        </div>

        <button
          onClick={logout}
          className="rounded-full border border-white/20 px-5 py-2 text-sm"
        >
          Sign out
        </button>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {resources.map(([key, label]) => (
          <button
            key={key}
            onClick={() => {
              if (key === selected) return;
              setSelected(key);
              setRows([]);
              setLoading(true);
              setJson("");
              setEditingId(null);
              setSelectedRow(null);
              setError("");
            }}
            className={`rounded-full border px-4 py-2 text-sm ${
              selected === key
                ? "border-white bg-white text-black"
                : "border-white/15 text-white/70"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <div className="flex items-center justify-between border-b border-white/10 p-4">
            <h2 className="font-medium">
              {resources.find((r) => r[0] === selected)?.[1]}
            </h2>

            <button
              onClick={() => load()}
              className="text-sm text-white/60"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="p-6 text-sm text-white/50">
              Loading…
            </p>
          ) : rows.length ? (
            <div className="divide-y divide-white/10">
              {rows.map((row, i) => (
                <div
                  key={String(row.id ?? i)}
                  className="flex flex-wrap items-start justify-between gap-3 p-4"
                >
                  <div className="min-w-0 flex-1">
                    <p className="break-all text-sm font-medium">
                      {String(
                        row.title ??
                        row.name ??
                        row.client_name ??
                        row.content_key ??
                        row.email ??
                        row.slug ??
                        row.id ??
                        `Record ${i + 1}`
                      )}
                    </p>

                    <p className="mt-1 line-clamp-2 break-all text-xs text-white/45">
                      {String(
                        row.message ??
                        row.details ??
                        row.excerpt ??
                        row.content ??
                        row.status ??
                        ""
                      )}
                    </p>

                    {inbox(selected) && (
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="text-xs text-white/50">
                          Status:
                        </span>

                        <select
                          aria-label="Status"
                          value={String(row.status ?? "new")}
                          disabled={updatingStatus}
                          onChange={(e) =>
                            void updateStatus(
                              row,
                              e.target.value
                            )
                          }
                          className="rounded-lg border border-white/15 bg-black px-3 py-1.5 text-xs text-white outline-none focus:border-white/50 disabled:opacity-50"
                        >
                          {(selected === "contact_messages" ? contactStatuses : quoteStatuses).map((status) => (
                            <option key={status} value={status}>
                              {status.charAt(0).toUpperCase() +
                                status.slice(1)}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-3">
                    {inbox(selected) && (
                      <button
                        onClick={() => setSelectedRow(row)}
                        className="text-xs font-medium text-white underline"
                      >
                        View details
                      </button>
                    )}

                    <button
                      className="text-xs underline"
                      onClick={() => {
                        setEditingId(row.id as string | number);
                        setJson(
                          JSON.stringify(
                            Object.fromEntries(
                              Object.entries(row).filter(
                                ([key]) => key !== "id"
                              )
                            ),
                            null,
                            2
                          )
                        );
                      }}
                    >
                      Edit JSON
                    </button>

                    <button
                      className="text-xs text-red-300"
                      onClick={() => remove(row.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="p-6 text-sm text-white/50">
              No records yet.
            </p>
          )}
        </div>

        <aside className="rounded-2xl border border-white/10 p-5">
          <h2 className="font-medium">
            {editingId ? "Update record" : "Create record"}
          </h2>

          <p className="mt-2 text-xs text-white/45">
            Enter a JSON object matching the selected database
            table&apos;s columns.
          </p>

          {templates[selected] && !editingId && (
            <button
              onClick={() => setJson(JSON.stringify(templates[selected], null, 2))}
              className="mt-3 text-xs underline"
            >
              Insert template
            </button>
          )}

          <textarea
            aria-label="Record JSON"
            value={json}
            onChange={(e) => setJson(e.target.value)}
            rows={14}
            placeholder={'{\n  "title": "Example"\n}'}
            className="mt-4 w-full rounded-lg border border-white/15 bg-black p-3 font-mono text-xs outline-none focus:border-white/50"
          />

          <button
            onClick={save}
            disabled={!json.trim()}
            className="mt-3 w-full rounded-full bg-white px-4 py-3 text-sm font-semibold text-black disabled:opacity-40"
          >
            {editingId ? "Save changes" : "Create record"}
          </button>

          {editingId && (
            <button
              onClick={() => {
                setEditingId(null);
                setJson("");
              }}
              className="mt-2 w-full py-2 text-xs text-white/50"
            >
              Cancel edit
            </button>
          )}
        </aside>
      </section>

      {error && (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-red-300/20 bg-red-300/5 p-3 text-sm text-red-200"
        >
          {error}
        </p>
      )}

      {selectedRow && inbox(selected) && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedRow(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="details-title"
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#151014] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[.2em] text-white/40">
                  ProjectDelta
                </p>
                <h2
                  id="details-title"
                  className="mt-2 text-xl font-semibold"
                >
                  {selected === "quote_requests" ? "Quote request details" : "Contact message"}
                </h2>
              </div>

              <button
                autoFocus
                onClick={() => setSelectedRow(null)}
                className="rounded-full border border-white/20 px-3 py-2 text-sm"
              >
                Close
              </button>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {[
                ["Name", selectedRow.name],
                ["Email", selectedRow.email],
                ...(selected === "quote_requests"
                  ? [
                      ["Company", selectedRow.company],
                      ["Phone", selectedRow.phone],
                      ["Service", selectedRow.service],
                      ["Budget", selectedRow.budget],
                    ]
                  : [["Subject", selectedRow.subject]]),
                ["Submitted", formatDate(selectedRow.created_at)],
                ["Status", selectedRow.status],
              ].map(([label, value]) => (
                <div
                  key={String(label)}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
                >
                  <p className="text-xs text-white/45">{String(label)}</p>
                  <p className="mt-2 break-all text-sm text-white">
                    {displayValue(value)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <p className="text-xs text-white/45">
                {selected === "quote_requests" ? "Project details" : "Message"}
              </p>
              <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-white/90">
                {displayValue(
                  selectedRow.details ?? selectedRow.message
                )}
              </p>
            </div>

            <div className="mt-5">
              <label
                htmlFor="quote-detail-status"
                className="text-sm font-medium"
              >
                Update request status
              </label>

              <select
                id="quote-detail-status"
                value={String(selectedRow.status ?? "new")}
                disabled={updatingStatus}
                onChange={(e) =>
                  void updateStatus(
                    selectedRow,
                    e.target.value
                  )
                }
                className="mt-2 w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white outline-none focus:border-white/50 disabled:opacity-50"
              >
                {(selected === "contact_messages" ? contactStatuses : quoteStatuses).map((status) => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() +
                      status.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

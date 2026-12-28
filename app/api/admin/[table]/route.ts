import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { readJsonObject } from "@/lib/request-guard";
import { supabaseAdminRequest, verifyAdminToken } from "@/lib/supabase";

type Context = { params: Promise<{ table: string }> };

// Sort column per table (ids are random UUIDs, so they can't be used for ordering).
const tables = new Map([
  ["contact_messages", "created_at"], ["quote_requests", "created_at"], ["projects", "created_at"],
  ["services", "created_at"], ["testimonials", "created_at"], ["blog_posts", "created_at"],
  ["site_content", "updated_at"],
]);

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const fail = (message: string, status: number) => NextResponse.json({ message }, { status });

async function guard(context: Context): Promise<string | NextResponse> {
  const token = (await cookies()).get("pd_admin_token")?.value;
  if (!token || !await verifyAdminToken(token)) return fail("Unauthorized", 401);
  const { table } = await context.params;
  return tables.has(table) ? table : fail("Unknown resource", 404);
}

/** Keep derived columns consistent with what the editor chose. */
function normalize(table: string, values: Record<string, unknown>, isNew: boolean) {
  const row = { ...values };
  // projects/services also have a legacy `published` flag that RLS still reads.
  if ((table === "projects" || table === "services") && typeof row.status === "string") {
    row.published = row.status === "published";
  }
  if (table === "blog_posts" && row.status === "published" && !row.published_at && (isNew || "published_at" in row)) {
    row.published_at = new Date().toISOString();
  }
  if (table === "site_content") row.updated_at = new Date().toISOString();
  return row;
}

async function run(action: () => Promise<NextResponse>, mutates = true) {
  try {
    const result = await action();
    if (mutates) revalidatePath("/", "layout"); // publish changes immediately
    return result;
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Request failed", mutates ? 400 : 500);
  }
}

export async function GET(_request: NextRequest, context: Context) {
  const table = await guard(context);
  if (typeof table !== "string") return table;
  return run(async () => NextResponse.json({
    data: await supabaseAdminRequest(table, "GET", undefined, `?select=*&order=${tables.get(table)}.desc`),
  }), false);
}

export async function POST(request: NextRequest, context: Context) {
  const table = await guard(context);
  if (typeof table !== "string") return table;
  const body = await readJsonObject(request);
  if (!body || !Object.keys(body).length) return fail("Invalid data", 400);
  return run(async () => NextResponse.json(
    { data: await supabaseAdminRequest(table, "POST", normalize(table, body, true)) }, { status: 201 },
  ));
}

export async function PATCH(request: NextRequest, context: Context) {
  const table = await guard(context);
  if (typeof table !== "string") return table;
  const { id, ...values } = (await readJsonObject(request)) ?? {};
  if (typeof id !== "string" || !UUID.test(id) || !Object.keys(values).length) return fail("An id and update fields are required.", 400);
  return run(async () => {
    const data = await supabaseAdminRequest(table, "PATCH", normalize(table, values, false), `?id=eq.${id}`);
    if (Array.isArray(data) && !data.length) throw new Error("Record not found.");
    return NextResponse.json({ data });
  });
}

export async function DELETE(request: NextRequest, context: Context) {
  const table = await guard(context);
  if (typeof table !== "string") return table;
  const id = request.nextUrl.searchParams.get("id");
  if (!id || !UUID.test(id)) return fail("A valid id is required.", 400);
  return run(async () => {
    const data = await supabaseAdminRequest(table, "DELETE", undefined, `?id=eq.${id}`);
    if (Array.isArray(data) && !data.length) throw new Error("Record not found.");
    return NextResponse.json({ success: true });
  });
}

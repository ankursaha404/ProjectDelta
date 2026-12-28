import { NextResponse } from "next/server";
import { getPublicServices } from "@/lib/public-content";
import { rateLimit, readJsonObject } from "@/lib/request-guard";
import { supabaseInsert } from "@/lib/supabase";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const validBudgets = new Set(["under-10k", "10k-25k", "25k-50k", "50k-plus"]);
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export async function POST(request: Request) {
  const limited = rateLimit(request, "quote", 5);
  if (limited) return limited;

  const payload = await readJsonObject(request);
  if (!payload) return NextResponse.json({ success: false, message: "Invalid request body." }, { status: 400 });

  const success = NextResponse.json({ success: true, message: "Thanks — we'll follow up with a proposal shortly." });
  if (text(payload.website)) return success; // spam trap

  const name = text(payload.name);
  const email = text(payload.email).toLowerCase();
  const company = text(payload.company);
  const budget = text(payload.budget);
  const message = text(payload.message);
  const service = (await getPublicServices()).find((s) => s.slug === payload.serviceSlug);

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100) errors.name = "Please enter your full name.";
  if (!EMAIL_REGEX.test(email) || email.length > 254) errors.email = "Please enter a valid email address.";
  if (company.length > 150) errors.company = "Company name is too long.";
  if (!service) errors.serviceSlug = "Please select a valid service.";
  if (budget && !validBudgets.has(budget)) errors.budget = "Please select a valid budget range.";
  if (message.length < 10 || message.length > 5000) errors.message = "Please tell us a bit more about the project (10 to 5000 characters).";
  if (!service || Object.keys(errors).length) return NextResponse.json({ success: false, message: "Please fix the errors below.", errors }, { status: 422 });

  try {
    await supabaseInsert("quote_requests", {
      name, email, company: company || null, service: service.title,
      service_slug: service.slug, budget: budget || null, details: message,
    });
    return success;
  } catch (error) {
    console.error("[quote] submission failed", error);
    return NextResponse.json({ success: false, message: "We couldn't save your request. Please try again later." }, { status: 503 });
  }
}

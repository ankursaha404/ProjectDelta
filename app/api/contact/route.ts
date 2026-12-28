import { NextResponse } from "next/server";
import { rateLimit, readJsonObject } from "@/lib/request-guard";
import { supabaseInsert } from "@/lib/supabase";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export async function POST(request: Request) {
  const limited = rateLimit(request, "contact", 5);
  if (limited) return limited;

  const payload = await readJsonObject(request);
  if (!payload) return NextResponse.json({ success: false, message: "Invalid request body." }, { status: 400 });

  const success = NextResponse.json({ success: true, message: "Thanks — we'll be in touch soon." });
  if (text(payload.website)) return success; // spam trap

  const name = text(payload.name);
  const email = text(payload.email).toLowerCase();
  const message = text(payload.message);

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100) errors.name = "Please enter your full name.";
  if (!EMAIL_REGEX.test(email) || email.length > 254) errors.email = "Please enter a valid email address.";
  if (message.length < 10 || message.length > 5000) errors.message = "Message must be between 10 and 5000 characters.";
  if (Object.keys(errors).length) return NextResponse.json({ success: false, message: "Please fix the errors below.", errors }, { status: 422 });

  try {
    await supabaseInsert("contact_messages", { name, email, message });
    return success;
  } catch (error) {
    console.error("[contact] submission failed", error);
    return NextResponse.json({ success: false, message: "We couldn't save your message. Please try again later." }, { status: 503 });
  }
}

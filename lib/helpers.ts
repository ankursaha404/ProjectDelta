import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind class names safely, resolving conflicts.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Convert an arbitrary string into a URL-safe slug.
 */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

/**
 * Format a year-only date for project cards.
 */
export function formatYear(year: number): string {
  return String(year);
}

/**
 * Truncate text to a maximum character length, breaking on word boundaries.
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const trimmed = text.slice(0, maxLength);
  const lastSpace = trimmed.lastIndexOf(" ");
  return `${trimmed.slice(0, lastSpace > 0 ? lastSpace : maxLength)}\u2026`;
}

/**
 * Clamp a number between a minimum and maximum.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Type-safe check for a non-null, non-undefined value. Useful in
 * .filter(isDefined) chains to narrow arrays.
 */
export function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

/** Allow site-relative paths and https links only (blocks javascript: and similar). */
export function safeHref(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const href = value.trim();
  if (/^\/(?![/\\])/.test(href) || /^https:\/\//i.test(href)) return href;
  return undefined;
}

/**
 * Images must be in /public or in this project's public Supabase Storage.
 * next/image throws on any other host, which would break the whole page.
 */
export function safeImageSrc(value: unknown): string | undefined {
  const src = safeHref(value);
  if (!src || src.startsWith("/")) return src;
  try {
    const target = new URL(src);
    const supabase = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "");
    return target.host === supabase.host && target.pathname.startsWith("/storage/v1/object/public/") ? src : undefined;
  } catch {
    return undefined;
  }
}

/** Stable, readable date in Bangladesh time; empty when missing or invalid. */
export function formatDate(value: string | null | undefined): string {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" }).format(date);
}

"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/helpers";

interface QuoteFormData {
  name: string;
  email: string;
  company: string;
  serviceSlug: string;
  budget: string;
  message: string;
}

type QuoteFormErrors = Partial<Record<keyof QuoteFormData, string>>;

interface ToastState {
  type: "success" | "error";
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const budgetOptions = [
  { value: "under-10k", label: "Under $10k" },
  { value: "10k-25k", label: "$10k – $25k" },
  { value: "25k-50k", label: "$25k – $50k" },
  { value: "50k-plus", label: "$50k+" },
];

const initialFormData: QuoteFormData = {
  name: "",
  email: "",
  company: "",
  serviceSlug: "",
  budget: "",
  message: "",
};

function validate(data: QuoteFormData): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = "Enter your full name.";
  }

  if (!data.email.trim() || !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!data.serviceSlug) {
    errors.serviceSlug = "Select a service.";
  }

  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = "Tell us a bit more about the project.";
  }

  return errors;
}

interface QuoteServiceOption {
  id: string;
  slug: string;
  title: string;
}

export function QuoteForm({ services }: { services: QuoteServiceOption[] }) {
  const [formData, setFormData] = useState<QuoteFormData>(initialFormData);
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting">("idle");
  const [toast, setToast] = useState<ToastState | null>(null);
  const honeypot = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!toast) return;
    const timeout = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(timeout);
  }, [toast]);

  function updateField<K extends keyof QuoteFormData>(field: K, value: QuoteFormData[K]) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          website: honeypot.current?.value,
          company: formData.company.trim() || undefined,
          budget: formData.budget || undefined,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.errors) {
          setErrors(result.errors as QuoteFormErrors);
        }
        setToast({ type: "error", message: result.message ?? "Something went wrong. Please try again." });
        return;
      }

      setToast({ type: "success", message: result.message ?? "Thanks — we'll follow up shortly." });
      setFormData(initialFormData);
      setErrors({});
    } catch {
      setToast({ type: "error", message: "Network error. Please try again." });
    } finally {
      setStatus("idle");
    }
  }

  return (
    <>
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Spam trap: hidden from people, often filled in by bots. */}
        <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="quote-name" className="text-sm font-medium text-white">
              Name
            </label>
            <input
              id="quote-name"
              type="text"
              autoComplete="name"
            maxLength={100}
              value={formData.name}
              onChange={(event) => updateField("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "quote-name-error" : undefined}
              className={cn(
                "rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition-colors duration-200 focus:border-white/40",
                errors.name ? "border-white" : "border-white/10",
              )}
              placeholder="Jane Doe"
            />
            {errors.name ? (
              <p id="quote-name-error" className="flex items-center gap-1.5 text-xs text-white/70">
                <ErrorIcon />
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="quote-email" className="text-sm font-medium text-white">
              Email
            </label>
            <input
              id="quote-email"
              type="email"
              autoComplete="email"
            maxLength={254}
              value={formData.email}
              onChange={(event) => updateField("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "quote-email-error" : undefined}
              className={cn(
                "rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition-colors duration-200 focus:border-white/40",
                errors.email ? "border-white" : "border-white/10",
              )}
              placeholder="jane@company.com"
            />
            {errors.email ? (
              <p id="quote-email-error" className="flex items-center gap-1.5 text-xs text-white/70">
                <ErrorIcon />
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="quote-company" className="text-sm font-medium text-white">
            Company <span className="text-white/40">(optional)</span>
          </label>
          <input
            id="quote-company"
            type="text"
            autoComplete="organization"
            maxLength={150}
            value={formData.company}
            onChange={(event) => updateField("company", event.target.value)}
            className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition-colors duration-200 focus:border-white/40"
            placeholder="Company name"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="quote-service" className="text-sm font-medium text-white">
              Service
            </label>
            <select
              id="quote-service"
              value={formData.serviceSlug}
              onChange={(event) => updateField("serviceSlug", event.target.value)}
              aria-invalid={Boolean(errors.serviceSlug)}
              aria-describedby={errors.serviceSlug ? "quote-service-error" : undefined}
              className={cn(
                "rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-white outline-none transition-colors duration-200 focus:border-white/40",
                formData.serviceSlug ? "text-white" : "text-white/40",
                errors.serviceSlug ? "border-white" : "border-white/10",
              )}
            >
              <option value="" disabled>
                Select a service
              </option>
              {services.map((service) => (
                <option key={service.id} value={service.slug} className="text-white">
                  {service.title}
                </option>
              ))}
            </select>
            {errors.serviceSlug ? (
              <p id="quote-service-error" className="flex items-center gap-1.5 text-xs text-white/70">
                <ErrorIcon />
                {errors.serviceSlug}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="quote-budget" className="text-sm font-medium text-white">
              Budget <span className="text-white/40">(optional)</span>
            </label>
            <select
              id="quote-budget"
              value={formData.budget}
              onChange={(event) => updateField("budget", event.target.value)}
              className={cn(
                "rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm outline-none transition-colors duration-200 focus:border-white/40",
                formData.budget ? "text-white" : "text-white/40",
              )}
            >
              <option value="">Select a range</option>
              {budgetOptions.map((option) => (
                <option key={option.value} value={option.value} className="text-white">
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="quote-message" className="text-sm font-medium text-white">
            Project details
          </label>
          <textarea
            id="quote-message"
            rows={5}
            maxLength={5000}
            value={formData.message}
            onChange={(event) => updateField("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "quote-message-error" : undefined}
            className={cn(
              "resize-none rounded-xl border bg-white/[0.02] px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition-colors duration-200 focus:border-white/40",
              errors.message ? "border-white" : "border-white/10",
            )}
            placeholder="What are you looking to build, and by when?"
          />
          {errors.message ? (
            <p id="quote-message-error" className="flex items-center gap-1.5 text-xs text-white/70">
              <ErrorIcon />
              {errors.message}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === "submitting" ? "Submitting..." : "Request a quote"}
        </button>
      </form>

      <ToastViewport toast={toast} />
    </>
  );
}

function ErrorIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="7" cy="7" r="6.25" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 4.5V7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="7" cy="9.6" r="0.6" fill="currentColor" />
    </svg>
  );
}

function ToastViewport({ toast }: { toast: ToastState | null }) {
  return (
    <div className="pointer-events-none fixed bottom-4 left-4 right-4 z-[100] flex flex-col items-end gap-2 sm:bottom-6 sm:left-auto sm:right-6">
      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            role="status"
            aria-live="polite"
            className="pointer-events-auto flex max-w-sm items-center gap-3 rounded-xl border border-white/15 bg-black/95 px-5 py-4 shadow-2xl shadow-black/50 backdrop-blur"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/20 text-white">
              {toast.type === "success" ? (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2 6.2L4.8 9L10 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M3 3L9 9M9 3L3 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              )}
            </span>
            <p className="text-sm text-white">{toast.message}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

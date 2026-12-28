"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { siteConfig } from "@/config/site";
import { safeHref } from "@/lib/helpers";
import { Container } from "@/components/shared/Container";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

/**
 * Above-the-fold introduction. Animates on mount rather than on scroll,
 * since it's already in the viewport on load.
 */
interface HeroProps {
  content?: {
    eyebrow?: string;
    title?: string;
    description?: string;
    primary_label?: string;
    primary_href?: string;
    secondary_label?: string;
    secondary_href?: string;
  };
}

export function Hero({ content = {} }: HeroProps) {
  // The stored record still holds the old "Get a Quote" default, which duplicated
  // the header button. Treat it as unset; any other CMS label and link are used as is.
  const label = content.primary_label?.trim();
  const useDefault = !label || label === "Get a Quote";
  const primaryLabel = useDefault ? "Start a project" : label;
  const primaryHref = useDefault ? "/contact" : (safeHref(content.primary_href) ?? "/contact");

  return (
    <section className="relative overflow-hidden border-b border-white/10 pb-20 pt-28 sm:pb-28 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-white/10 blur-[140px]"
      />

      <Container className="flex flex-col items-start gap-8">
        <motion.span
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-white/60"
        >
          {content.eyebrow || siteConfig.tagline}
        </motion.span>

        <motion.h1
          initial="hidden"
          animate="visible"
          custom={0.08}
          variants={fadeUp}
          className="max-w-4xl text-4xl font-medium tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          {content.title || "We build brands and products people remember."}
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          custom={0.16}
          variants={fadeUp}
          className="max-w-2xl text-base text-white/60 sm:text-lg"
        >
          {content.description || siteConfig.description}
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          custom={0.24}
          variants={fadeUp}
          className="flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <Link
            href={primaryHref}
            className="flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
          >
            {primaryLabel}
          </Link>
          <Link
            href={safeHref(content.secondary_href) ?? "/projects"}
            className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            {content.secondary_label || "View our work"}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M3 11L11 3M11 3H4M11 3V10"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}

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
    <section className="relative isolate flex min-h-[92svh] items-center overflow-hidden border-b border-white/10 bg-[radial-gradient(90%_80%_at_85%_35%,#590D25_0%,#35101F_35%,#080809_75%)] pb-16 pt-28">
      {/* Nested deltas: the brand mark, drawn in on load */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 540"
        fill="none"
        className="delta pointer-events-none absolute -right-40 top-16 -z-10 w-[38rem] opacity-40 md:-right-16 md:w-[46rem] md:opacity-90 lg:right-0"
      >
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            d={`M300 ${20 + i * 56}L${580 - i * 48} ${505 - i * 14}H${20 + i * 48}Z`}
            pathLength={1}
            stroke={i === 3 ? "#D7B7A0" : "#C04A65"}
            strokeOpacity={i === 3 ? 0.9 : 0.25 + i * 0.07}
            style={{ animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </svg>

      <Container className="flex flex-col items-start gap-8">
        <motion.span
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="inline-flex items-center gap-2 border-l border-champagne pl-4 text-sm text-champagne"
        >
          {content.eyebrow || siteConfig.tagline}
        </motion.span>

        <motion.h1
          initial="hidden"
          animate="visible"
          custom={0.08}
          variants={fadeUp}
          className="max-w-4xl font-display text-5xl font-medium leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-8xl"
        >
          {content.title || "We build brands and products people remember."}
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          custom={0.16}
          variants={fadeUp}
          className="max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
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
            className="flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-medium text-black"
          >
            {primaryLabel}
          </Link>
          <Link
            href={safeHref(content.secondary_href) ?? "/projects"}
            className="flex items-center justify-center gap-2 rounded-full border border-champagne/40 px-8 py-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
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

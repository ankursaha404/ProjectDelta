"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/shared/Container";

const stack = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Figma",
  "React",
  "Node.js",
  "Vercel",
];

/**
 * Infinite-scrolling strip of the tools the studio builds with. Pauses
 * automatically for users who prefer reduced motion.
 */
export function TechStackStrip() {
  const reduceMotion = useReducedMotion();
  const items = [...stack, ...stack];

  return (
    <div className="border-b border-white/10 bg-black py-6">
      <Container>
        <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.2em] text-white/40 sm:text-left">
          Tools we build with
        </p>
      </Container>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <motion.div
          className="flex w-max shrink-0 items-center gap-12 pr-12"
          animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={reduceMotion ? undefined : { duration: 24, ease: "linear", repeat: Infinity }}
        >
          {items.map((label, index) => (
            <span
              key={`${label}-${index}`}
              className="whitespace-nowrap text-xl font-medium tracking-tight text-white/30 sm:text-2xl"
            >
              {label}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

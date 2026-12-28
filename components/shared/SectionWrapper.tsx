"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/helpers";

interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
  className?: string;
  spacing?: "tight" | "default" | "loose";
  divider?: "top" | "bottom" | "both" | "none";
}

const spacingMap = {
  tight: "py-16 sm:py-20",
  default: "py-20 sm:py-28",
  loose: "py-24 sm:py-32 lg:py-40",
} as const;

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * Shared vertical rhythm + one-time scroll reveal for homepage sections.
 * Every homepage section composes through this instead of defining its
 * own spacing, border, or entrance animation.
 */
export function SectionWrapper({
  children,
  id,
  className,
  spacing = "default",
  divider = "none",
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={revealVariants}
      className={cn(
        spacingMap[spacing],
        (divider === "top" || divider === "both") && "border-t border-white/10",
        (divider === "bottom" || divider === "both") && "border-b border-white/10",
        className,
      )}
    >
      {children}
    </motion.section>
  );
}

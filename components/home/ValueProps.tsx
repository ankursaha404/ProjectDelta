"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { SectionWrapper } from "@/components/shared/SectionWrapper";

interface ValueProp {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
}

const valueProps: ValueProp[] = [
  {
    id: "strategy",
    title: "Strategy before pixels",
    description:
      "Every engagement starts with research and a clear point of view, not a template pulled off the shelf.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "systems",
    title: "Systems, not one-offs",
    description:
      "We design and build in reusable components and tokens, so what we ship keeps working long after launch.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "shipping",
    title: "Built to ship",
    description:
      "Design and engineering move in parallel from week one, so what gets designed is what actually gets built.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2C15 4 17 8 16 14L12 18L8 14C7 8 9 4 12 2Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="9" r="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 15L6 22L9.5 19.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 15L18 22L14.5 19.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "partnership",
    title: "Long-term partnership",
    description:
      "Most clients stay with us well past launch. We'd rather earn the next project than chase the next lead.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="8" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="16" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export function ValueProps() {
  return (
    <SectionWrapper id="approach">
      <Container className="flex flex-col gap-12">
        <SectionTitle
          eyebrow="Why ProjectDelta"
          title="An approach built on fundamentals"
          description="No shortcuts, no filler. Just the disciplines that make a brand and product actually work."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {valueProps.map((prop) => (
            <motion.div key={prop.id} variants={item} className="flex flex-col gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white">
                {prop.icon}
              </span>
              <h3 className="text-lg font-medium text-white">{prop.title}</h3>
              <p className="text-sm leading-relaxed text-white/60">{prop.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </SectionWrapper>
  );
}

"use client";

import { motion, type Variants } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { SectionWrapper } from "@/components/shared/SectionWrapper";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Stakeholder interviews, market analysis, and a clear-eyed audit of where things stand today.",
  },
  {
    number: "02",
    title: "Define",
    description: "Strategy, positioning, and scope translated into a plan the whole team can commit to.",
  },
  {
    number: "03",
    title: "Design & Build",
    description: "Design and engineering move in parallel, with regular reviews so nothing drifts off course.",
  },
  {
    number: "04",
    title: "Ship & Grow",
    description: "Launch, monitor, and iterate — most engagements continue well past the first release.",
  },
];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export function ProcessTimeline() {
  return (
    <SectionWrapper id="process" divider="top">
      <Container className="flex flex-col gap-12">
        <SectionTitle
          eyebrow="How we work"
          title="A process built for clarity"
          description="The same four stages on every engagement, scaled to fit the size of the project."
        />
        <motion.ol
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map((step) => (
            <motion.li
              key={step.number}
              variants={item}
              className="flex flex-col gap-4 border-t-2 border-crimson pt-6 lg:even:mt-16"
            >
              <span className="font-display text-7xl leading-none text-champagne">{step.number}</span>
              <h3 className="font-display text-2xl text-white">{step.title}</h3>
              <p className="text-sm leading-relaxed text-white/60">{step.description}</p>
            </motion.li>
          ))}
        </motion.ol>
      </Container>
    </SectionWrapper>
  );
}

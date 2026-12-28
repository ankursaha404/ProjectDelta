"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { PublicTestimonial } from "@/lib/public-content";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { SectionWrapper } from "@/components/shared/SectionWrapper";

export function TestimonialsCarousel({ testimonials }: { testimonials: PublicTestimonial[] }) {
  const reduceMotion = useReducedMotion();
  // A looping marquee needs enough cards to fill the row; otherwise show them still.
  const loop = !reduceMotion && testimonials.length >= 4;
  const items = loop ? [...testimonials, ...testimonials] : testimonials;

  return (
    <SectionWrapper id="testimonials" divider="top">
      <Container className="flex flex-col gap-12">
        <SectionTitle eyebrow="Client voices" title="What clients say" align="center" />
      </Container>
      <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <motion.div
          className={loop ? "flex w-max gap-6 px-6" : "flex flex-wrap justify-center gap-6 px-4"}
          animate={loop ? { x: ["0%", "-50%"] } : undefined}
          transition={loop ? { duration: 40, ease: "linear", repeat: Infinity } : undefined}
        >
          {items.map((testimonial, index) => (
            <figure key={`${testimonial.id}-${index}`} aria-hidden={index >= testimonials.length} className="flex w-[min(320px,85vw)] shrink-0 flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-white/5 p-8 sm:w-[380px]">
              <blockquote className="text-base leading-relaxed text-white/80">&ldquo;{testimonial.quote}&rdquo;</blockquote>
              <figcaption className="flex flex-col gap-0.5">
                <span className="text-sm font-medium text-white">{testimonial.authorName}</span>
                <span className="text-xs text-white/50">{testimonial.authorRole}</span>
                {testimonial.rating ? (
                  <span role="img" aria-label={`Rated ${testimonial.rating} out of 5`} className="text-xs tracking-widest text-white/60">
                    {"★".repeat(testimonial.rating)}
                  </span>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

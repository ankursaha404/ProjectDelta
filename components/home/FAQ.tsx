import { Accordion, type AccordionItem } from "@/components/shared/Accordion";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { SectionWrapper } from "@/components/shared/SectionWrapper";

const faqItems: AccordionItem[] = [
  {
    id: "timeline",
    question: "How long does a typical project take?",
    answer:
      "It depends on scope. A focused identity project usually runs 4–6 weeks; a combined strategy, design, and development engagement typically runs 10–16 weeks. We'll give you a realistic timeline before any work starts.",
  },
  {
    id: "scope",
    question: "Do you work on branding and development together?",
    answer:
      "Yes — most of our engagements span strategy, design, and development so the brand and the product stay consistent. We're also happy to join mid-stream on a single discipline if that's what you need.",
  },
  {
    id: "process",
    question: "What does the process look like?",
    answer:
      "Every engagement moves through the same four stages: Discover, Define, Design & Build, and Ship & Grow. The stages stay the same regardless of project size; only the depth of each one changes.",
  },
  {
    id: "pricing",
    question: "How is a project scoped and priced?",
    answer:
      "We scope fixed-price projects after an initial discovery call, based on the outcomes you need rather than hours logged. For longer partnerships, we also offer monthly retainers.",
  },
  {
    id: "post-launch",
    question: "Do you support projects after launch?",
    answer:
      "Most clients stay with us well past launch, whether that's ongoing design system support, new feature work, or campaign extensions. We can outline post-launch options as part of your proposal.",
  },
];

export function FAQ() {
  return (
    <SectionWrapper id="faq" divider="top">
      <Container size="narrow" className="flex flex-col gap-12">
        <SectionTitle eyebrow="Good to know" title="Frequently asked questions" />
        <Accordion items={faqItems} />
      </Container>
    </SectionWrapper>
  );
}

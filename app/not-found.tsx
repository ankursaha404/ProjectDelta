import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";

export default function NotFound() {
  return (
    <Container size="narrow">
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-8 py-24 text-center">
        <span className="text-sm font-medium uppercase tracking-[0.2em] text-white/40">404</span>
        <SectionTitle as="h1"
          align="center"
          title="This page doesn't exist."
          description="The page you're looking for may have moved or never existed. Check the URL, or head back to the homepage."
        />
        <Link
          href="/"
          className="flex items-center rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
        >
          Back to homepage
        </Link>
      </div>
    </Container>
  );
}

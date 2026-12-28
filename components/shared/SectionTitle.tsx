import { ReactNode } from "react";
import { cn } from "@/lib/helpers";

interface SectionTitleProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  /** Use "h1" for the page's main heading. */
  as?: "h1" | "h2";
}

/**
 * Standard section heading used across the site: an optional eyebrow label,
 * a title, and an optional supporting description.
 */
export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  as: Heading = "h2",
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">
          {eyebrow}
        </span>
      ) : null}
      <Heading className="text-3xl font-medium tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </Heading>
      {description ? (
        <p className={cn("max-w-2xl text-base text-white/60 sm:text-lg", align === "center" && "mx-auto")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

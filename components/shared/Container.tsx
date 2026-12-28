import { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/helpers";

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  as?: ElementType;
  size?: "default" | "narrow" | "wide";
}

const sizeMap = {
  default: "max-w-7xl",
  narrow: "max-w-4xl",
  wide: "max-w-[1600px]",
} as const;

/**
 * Centralized content-width wrapper. Every section should compose its
 * horizontal rhythm through this component rather than ad-hoc max-widths.
 */
export function Container({
  children,
  as: Tag = "div",
  size = "default",
  className,
  ...props
}: ContainerProps) {
  return (
    <Tag
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizeMap[size], className)}
      {...props}
    >
      {children}
    </Tag>
  );
}

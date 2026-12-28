import Link from "next/link";
import { Service, ServiceCategory, ServiceIconName } from "@/types/service";
import { cn } from "@/lib/helpers";

export const categoryLabels: Record<ServiceCategory, string> = {
  strategy: "Strategy",
  design: "Design",
  development: "Development",
  growth: "Growth",
};

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

export function ServiceIcon({ name, className }: ServiceIconProps) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "none" as const,
    "aria-hidden": true as const,
    className,
  };

  switch (name) {
    case "compass":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M12.8 7.2L11.3 11.3L7.2 12.8L8.7 8.7L12.8 7.2Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <path
            d="M10 2.5L17.5 6.5L10 10.5L2.5 6.5L10 2.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M2.5 10.5L10 14.5L17.5 10.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2.5 14.5L10 18.5L17.5 14.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "code":
      return (
        <svg {...common}>
          <path
            d="M7 5.5L2.5 10L7 14.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 5.5L17.5 10L13 14.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M11.5 3.5L8.5 16.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "trending-up":
      return (
        <svg {...common}>
          <path
            d="M2.5 14L7.5 9L11 12L17.5 5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12.5 5H17.5V10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "pen-tool":
      return (
        <svg {...common}>
          <path
            d="M15.5 2.5L17.5 4.5L7 15L3 17L5 13L15.5 2.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M12 6L14 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "search":
      return (
        <svg {...common}>
          <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M18 18L14 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

interface ServiceCardProps {
  service: Service;
  className?: string;
}

export function ServiceCard({ service, className }: ServiceCardProps) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group flex h-full flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.04] sm:p-8",
        className,
      )}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors duration-300 group-hover:border-white/30 group-hover:text-white">
            <ServiceIcon name={service.icon} />
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/40">
            {categoryLabels[service.category]}
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-medium tracking-tight text-white sm:text-2xl">{service.title}</h3>
          <p className="text-sm text-white/60 sm:text-base">{service.shortDescription}</p>
        </div>
      </div>

      <span className="flex items-center gap-2 text-sm font-medium text-white/70 transition-colors duration-300 group-hover:text-white">
        Learn more
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        >
          <path d="M1 7H13M13 7L8 2M13 7L8 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </Link>
  );
}

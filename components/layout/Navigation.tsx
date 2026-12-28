"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { NavItem } from "@/config/site";
import { cn } from "@/lib/helpers";

/**
 * Primary desktop navigation. Items with a `megaMenu` definition open a
 * full-width panel on hover/focus; plain items are simple links.
 */
export function Navigation({ items }: { items: NavItem[] }) {
  const [activeItem, setActiveItem] = useState<string | null>(null);

  return (
    <nav
      className="hidden items-center gap-1 lg:flex"
      onMouseLeave={() => setActiveItem(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActiveItem(null);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setActiveItem(null);
      }}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("a")) setActiveItem(null);
      }}
      aria-label="Primary"
    >
      {items.map((item) => {
        const isActive = activeItem === item.label;

        return (
          <div key={item.label} className="relative" onMouseEnter={() => setActiveItem(item.label)} onFocus={() => setActiveItem(item.label)}>
            <Link
              href={item.href}
              className={cn(
                "relative flex items-center gap-1 px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white",
                isActive && "text-white",
              )}
              aria-expanded={item.megaMenu ? isActive : undefined}
            >
              {item.label}
              {item.megaMenu ? (
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  className={cn("transition-transform duration-200", isActive && "rotate-180")}
                  aria-hidden="true"
                >
                  <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : null}
            </Link>

            <AnimatePresence>
              {item.megaMenu && isActive ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute left-1/2 top-full z-40 mt-3 w-[640px] -translate-x-1/2 rounded-2xl border border-white/10 bg-black p-6 shadow-2xl shadow-black/50"
                >
                  <div className="grid grid-cols-3 gap-6">
                    {item.megaMenu.columns.map((column) => (
                      <div key={column.heading} className="flex flex-col gap-3">
                        <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/40">
                          {column.heading}
                        </span>
                        <ul className="flex flex-col gap-2">
                          {column.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                className="group flex flex-col gap-0.5 rounded-md px-2 py-1.5 -mx-2 transition-colors hover:bg-white/5"
                              >
                                <span className="text-sm text-white/90 group-hover:text-white">
                                  {link.label}
                                </span>
                                {link.description ? (
                                  <span className="text-xs text-white/40">{link.description}</span>
                                ) : null}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {item.megaMenu.featured ? (
                    <Link
                      href={item.megaMenu.featured.href}
                      className="mt-6 flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 transition-colors hover:border-white/30"
                    >
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-white">{item.megaMenu.featured.label}</span>
                        <span className="text-xs text-white/40">{item.megaMenu.featured.description}</span>
                      </div>
                      <span aria-hidden="true" className="text-white/60">&rarr;</span>
                    </Link>
                  ) : null}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
}

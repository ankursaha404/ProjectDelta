"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig, type NavItem } from "@/config/site";
import { cn } from "@/lib/helpers";

interface MobileMenuProps {
  items: NavItem[];
  open: boolean;
  onClose: () => void;
}

/**
 * Full-screen mobile navigation drawer. Mega menu items render as
 * expandable accordions rather than hover panels.
 */
export function MobileMenu({ items, open, onClose }: MobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      opener?.focus();
    };
    // onClose is recreated on every parent render; only react to open/close.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-gradient-to-b from-black via-wine to-maroon lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
            <Link href="/" onClick={onClose} className="text-lg font-semibold tracking-tight text-white">
              {siteConfig.name}
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M1 1L17 17M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-1 flex-col overflow-y-auto px-4 py-6" aria-label="Mobile primary">
            {items.map((item) => {
              const isExpanded = expanded === item.label;

              if (!item.megaMenu) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={onClose}
                    className="border-b border-white/10 py-4 font-display text-3xl text-white"
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.label} className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setExpanded(isExpanded ? null : item.label)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-center justify-between py-4 font-display text-3xl text-white"
                  >
                    {item.label}
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 10 10"
                      fill="none"
                      className={cn("transition-transform duration-200", isExpanded && "rotate-180")}
                      aria-hidden="true"
                    >
                      <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  <AnimatePresence>
                    {isExpanded ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-4 pb-5 pl-1">
                          {item.megaMenu.columns.map((column) => (
                            <div key={column.heading} className="flex flex-col gap-2">
                              <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/40">
                                {column.heading}
                              </span>
                              {column.links.map((link) => (
                                <Link
                                  key={link.href}
                                  href={link.href}
                                  onClick={onClose}
                                  className="text-base text-white/80"
                                >
                                  {link.label}
                                </Link>
                              ))}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="border-t border-white/10 px-4 py-6">
            <Link
              href="/contact"
              onClick={onClose}
              className="flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium text-black"
            >
              Start a project
            </Link>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

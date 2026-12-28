"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { search, groupSearchResults, type SearchItem } from "@/lib/search";

interface SearchOverlayProps {
  index: SearchItem[];
  onClose: () => void;
}

/**
 * Full-screen search overlay. Queries service and project titles and
 * descriptions via lib/search and groups results by type.
 */
export function SearchOverlay({ index, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const grouped = useMemo(() => groupSearchResults(search(query, index)), [query, index]);
  const hasQuery = query.trim().length >= 2;
  const hasResults = grouped.services.length > 0 || grouped.projects.length > 0;

  return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex flex-col bg-black/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Site search"
        >
          <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 pt-24 sm:pt-32">
            <div className="flex items-center gap-3 border-b border-white/20 pb-4">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0 text-white/50">
                <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M18 18L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search services and work…"
                className="w-full bg-transparent text-xl text-white placeholder:text-white/40 focus:outline-none"
                aria-label="Search"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M1 1L17 17M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-8">
              {!hasQuery ? (
                <p className="text-sm text-white/40">Search across services and work. Try “design” or “brand”.</p>
              ) : !hasResults ? (
                <p className="text-sm text-white/40">No results for &ldquo;{query}&rdquo;.</p>
              ) : (
                <div className="flex flex-col gap-8">
                  {grouped.services.length > 0 ? (
                    <div className="flex flex-col gap-3">
                      <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/40">
                        Services
                      </span>
                      <ul className="flex flex-col gap-1">
                        {grouped.services.map((result) => (
                          <li key={result.id}>
                            <Link
                              href={result.href}
                              onClick={onClose}
                              className="flex flex-col gap-0.5 rounded-lg px-3 py-2.5 -mx-3 transition-colors hover:bg-white/5"
                            >
                              <span className="text-base text-white">{result.title}</span>
                              <span className="text-sm text-white/50">{result.description}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {grouped.projects.length > 0 ? (
                    <div className="flex flex-col gap-3">
                      <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/40">
                        Work
                      </span>
                      <ul className="flex flex-col gap-1">
                        {grouped.projects.map((result) => (
                          <li key={result.id}>
                            <Link
                              href={result.href}
                              onClick={onClose}
                              className="flex flex-col gap-0.5 rounded-lg px-3 py-2.5 -mx-3 transition-colors hover:bg-white/5"
                            >
                              <span className="text-base text-white">{result.title}</span>
                              <span className="text-sm text-white/50">{result.description}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        </motion.div>
  );
}

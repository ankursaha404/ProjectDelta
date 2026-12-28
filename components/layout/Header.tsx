"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container";
import { Navigation } from "@/components/layout/Navigation";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { cn } from "@/lib/helpers";
import type { NavItem } from "@/config/site";
import type { SearchItem } from "@/lib/search";

/**
 * Sticky site header: logo, desktop navigation with mega menu, search
 * trigger, CTA, and the mobile menu trigger.
 */
export function Header({ nav, searchIndex }: { nav: NavItem[]; searchIndex: SearchItem[] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, searchOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full border-b border-transparent transition-colors duration-300",
          scrolled && "border-white/10 bg-black/80 backdrop-blur-md",
        )}
      >
        <Container>
          <div className="flex h-16 items-center justify-between sm:h-20">
            <Link href="/" className="text-lg font-semibold tracking-tight text-white">
              {siteConfig.name}
            </Link>

            <Navigation items={nav} />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
                className="flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M18 18L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>

              <Link
                href="/quote"
                className="hidden items-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-90 lg:flex"
              >
                Get a Quote
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
              >
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
                  <path d="M1 1H17M1 7H17M1 13H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu items={nav} open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <AnimatePresence>
        {searchOpen ? <SearchOverlay index={searchIndex} onClose={() => setSearchOpen(false)} /> : null}
      </AnimatePresence>
    </>
  );
}

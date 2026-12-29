import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/shared/MotionProvider";
import { defaultMetadata } from "@/lib/metadata";
import { getPublicProjects, getPublicServices } from "@/lib/public-content";
import { buildNav } from "@/lib/navigation";
import { buildSearchIndex } from "@/lib/search";
import { PageCurtain } from "@/components/shared/PageCurtain";
import "./globals.css";

// Self-hosted so builds never depend on reaching Google Fonts.
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const display = localFont({
  src: "./fonts/display.woff2",
  weight: "400 900",
  variable: "--font-display",
  display: "swap",
});

export const metadata = defaultMetadata;

export const viewport = {
  themeColor: "#080809",
  width: "device-width",
  initialScale: 1,
};

/**
 * Root layout. Dark mode is enforced at the document level per the site's
 * black & white design language; there is no light-mode toggle.
 */
export default async function RootLayout({ children }: { children: ReactNode }) {
  const [services, projects] = await Promise.all([getPublicServices(), getPublicProjects()]);

  return (
    <html lang="en" className={`dark ${inter.variable} ${display.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-black font-sans text-white antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
        >
          Skip to content
        </a>
        <MotionProvider>
          <PageCurtain />
          <Header nav={buildNav(services)} searchIndex={buildSearchIndex(services, projects)} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container";

/**
 * Site-wide footer: brand blurb, sitemap columns, socials, and legal line.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black">
      <Container>
        <div className="flex flex-col gap-12 py-16 lg:flex-row lg:justify-between">
          <div className="flex max-w-sm flex-col gap-4">
            <Link href="/" className="text-lg font-semibold tracking-tight text-white">
              {siteConfig.name}
            </Link>
            <p className="text-sm text-white/50">{siteConfig.description}</p>
            <a href={`mailto:${siteConfig.contact.email}`} className="text-sm text-white/70 hover:text-white">
              {siteConfig.contact.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-2">
            {siteConfig.footerNav.map((group) => (
              <div key={group.heading} className="flex flex-col gap-3">
                <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/40">
                  {group.heading}
                </span>
                <ul className="flex flex-col gap-2">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-white/60 hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/40">
            &copy; {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {siteConfig.socials.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noreferrer noopener"
                className="text-xs text-white/40 hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}

import type { JSX } from "react";
import Image from "next/image";
import { team } from "@/data/team";
import { TeamSocial } from "@/types/team";
import { Container } from "@/components/shared/Container";
import { SectionTitle } from "@/components/shared/SectionTitle";

const socialIconPaths: Record<TeamSocial["platform"], JSX.Element> = {
  linkedin: (
    <path d="M4 4.5h2.2v9H4v-9Zm1.1-3.5a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6ZM8.2 4.5h2.1v1.2h.03c.3-.55 1.02-1.2 2.1-1.2 2.24 0 2.66 1.42 2.66 3.27V13.5h-2.2V8.2c0-.8-.02-1.83-1.12-1.83-1.12 0-1.29.85-1.29 1.77v5.36H8.2v-9Z" />
  ),
  twitter: (
    <path d="M14 5.1c-.4.2-.83.33-1.28.4a2.24 2.24 0 0 0 .98-1.24c-.43.26-.9.44-1.4.54a2.2 2.2 0 0 0-3.75 2c-1.83-.09-3.45-.97-4.54-2.3a2.2 2.2 0 0 0 .68 2.94c-.36-.01-.7-.11-1-.28v.03c0 1.08.77 1.98 1.79 2.18-.33.09-.68.1-1.02.04.29.9 1.12 1.55 2.1 1.57A4.42 4.42 0 0 1 3 11.8a6.24 6.24 0 0 0 3.38 1c4.06 0 6.28-3.36 6.28-6.28l-.01-.29c.43-.31.8-.7 1.35-1.13Z" />
  ),
  dribbble: (
    <path d="M9 2.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm4.3 3a5.3 5.3 0 0 1 1.13 3.05c-.16-.03-1.79-.37-3.44-.16-.04-.09-.07-.19-.11-.29-.1-.24-.21-.48-.33-.71 1.83-.75 2.66-1.82 2.75-1.89ZM9 3.7c1.14 0 2.19.39 3.02 1.04-.08.06-.83 1.05-2.59 1.72-.81-1.49-1.71-2.71-1.85-2.9.46-.12.94-.19 1.42.14Zm-2.6.42c.13.18 1.02 1.4 1.84 2.86-2.32.62-4.36.6-4.58.6a5.3 5.3 0 0 1 2.74-3.46ZM3.7 9v-.14c.21 0 2.6.03 5.08-.7.14.27.27.55.39.83l-.16.05c-2.66.86-4.07 3.22-4.18 3.4A5.28 5.28 0 0 1 3.7 9Zm5.3 5.3a5.27 5.27 0 0 1-3.28-1.14c.09-.19 1.15-2.29 4.06-3.29l.06-.02c.68 1.86 1 3.42 1.08 3.87-.61.4-1.35.58-1.92.58Zm3.09-.98c-.06-.35-.35-1.83-.98-3.63 1.55-.25 2.91.16 3.08.21a5.31 5.31 0 0 1-2.1 3.42Z" />
  ),
  github: (
    <path d="M9 1.5a7.5 7.5 0 0 0-2.37 14.62c.38.07.5-.16.5-.36v-1.4c-2.06.45-2.5-.87-2.5-.87-.34-.85-.83-1.08-.83-1.08-.68-.46.05-.45.05-.45.75.05 1.14.77 1.14.77.67 1.13 1.75.8 2.18.62.07-.48.26-.8.47-.98-1.64-.19-3.37-.82-3.37-3.64 0-.8.29-1.46.76-1.98-.08-.19-.33-.94.07-1.96 0 0 .62-.2 2.03.75a7.06 7.06 0 0 1 3.7 0c1.41-.95 2.03-.75 2.03-.75.4 1.02.15 1.77.07 1.96.47.52.76 1.18.76 1.98 0 2.83-1.73 3.45-3.38 3.63.27.23.5.68.5 1.38v2.04c0 .2.12.44.51.36A7.5 7.5 0 0 0 9 1.5Z" />
  ),
  website: (
    <path d="M9 2a7 7 0 1 0 0 14A7 7 0 0 0 9 2Zm5.45 6.3h-2.4a10.4 10.4 0 0 0-.66-3.05 5.53 5.53 0 0 1 3.06 3.05ZM9 3.4c.5.6 1.13 1.75 1.42 3.4H7.58c.29-1.65.92-2.8 1.42-3.4Zm-2.4.85a10.4 10.4 0 0 0-.66 3.05h-2.4a5.53 5.53 0 0 1 3.06-3.05ZM3.55 9.7h2.4c.08 1.1.3 2.13.66 3.05a5.53 5.53 0 0 1-3.06-3.05Zm3.6 0h3.7c-.29 1.65-.92 2.8-1.42 3.4-.5-.6-1.13-1.75-1.42-3.4Zm4.34 3.05c.36-.92.58-1.95.66-3.05h2.4a5.53 5.53 0 0 1-3.06 3.05Z" />
  ),
};

function TeamSocialIcon({ platform }: { platform: TeamSocial["platform"] }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
      {socialIconPaths[platform]}
    </svg>
  );
}

export function TeamSection() {
  const sortedTeam = [...team].sort((a, b) => a.order - b.order);

  if (sortedTeam.length === 0) return null;

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionTitle eyebrow="The team" title="Who you'll work with" className="mb-12" />

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {sortedTeam.map((member) => (
            <div key={member.id} className="flex flex-col gap-4">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
                <Image
                  src={member.image.src}
                  alt={member.image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-medium tracking-tight text-white">{member.name}</h3>
                <p className="text-sm text-white/50">{member.role}</p>
              </div>

              <p className="text-sm text-white/60">{member.bio}</p>

              {member.socials.length > 0 ? (
                <div className="flex items-center gap-3 pt-1">
                  {member.socials.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${member.name} on ${social.platform}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-white/30 hover:text-white"
                    >
                      <TeamSocialIcon platform={social.platform} />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

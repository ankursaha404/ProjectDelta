export interface TeamSocial {
  platform: "linkedin" | "twitter" | "dribbble" | "github" | "website";
  url: string;
}

export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  role: string;
  bio: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  socials: TeamSocial[];
  order: number;
}

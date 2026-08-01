export type Social = {
  id: string;
  label: string;
  href: string;
  icon: string;
};

/**
 * Icons are the SVGs exported from the Figma file itself.
 * Replace `href` with your real profiles — these are placeholders.
 */
export const socials: Social[] = [
  { id: "twitter", label: "Twitter", href: "https://twitter.com/", icon: "/icons/social/twitter.svg" },
  { id: "github", label: "GitHub", href: "https://github.com/", icon: "/icons/social/github.svg" },
  { id: "discord", label: "Discord", href: "https://discord.com/", icon: "/icons/social/discord.svg" },
  { id: "medium", label: "Medium", href: "https://medium.com/", icon: "/icons/social/medium.svg" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/", icon: "/icons/social/linkedin.svg" },
  { id: "instagram", label: "Instagram", href: "https://instagram.com/", icon: "/icons/social/instagram.svg" },
  { id: "dribbble", label: "Dribbble", href: "https://dribbble.com/", icon: "/icons/social/dribbble.svg" },
  { id: "reddit", label: "Reddit", href: "https://reddit.com/", icon: "/icons/social/reddit.svg" },
];

/** The five shown in the "Let's Collaborate" band. */
export const ctaSocials = socials.filter((s) =>
  ["twitter", "github", "linkedin", "medium", "discord"].includes(s.id),
);

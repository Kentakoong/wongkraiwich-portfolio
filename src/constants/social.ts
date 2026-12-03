import { GitHub } from "@/components/icons/social/GitHub";
import { LinkedIn } from "@/components/icons/social/LinkedIn";

/** Profile URLs, shared by the nav, footer and contact links. */
export const social = {
  github: "https://github.com/kentakoong",
  linkedin: "https://www.linkedin.com/in/wongkraiwich",
} as const;

/** The same profiles as icon links (nav bar, tools page). */
export const socialProfiles = [
  { label: "GitHub", href: social.github, icon: GitHub },
  { label: "LinkedIn", href: social.linkedin, icon: LinkedIn },
] as const;

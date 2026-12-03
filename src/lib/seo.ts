import type { Person, Thing } from "schema-dts";

import { social } from "@/constants/social";

export const site = {
  name: "Wongkraiwich Chuenchomphu",
  /** For search engines and structured data only; not shown on the page */
  nameTh: "วงศ์ไกรวิชชญ์ ชื่นชมภู",
  url: "https://wongkraiwich.dev",
  jobTitle: "Frontend Engineer",
  description:
    "Frontend engineer building typed, fast interfaces in React and TypeScript.",
  image: "/og.png",
} as const;

export const absolute = (path: string) => new URL(path, site.url).href;

/**
 * Head tags for one page: title, description, canonical URL, Open Graph and
 * the X card. Child routes override the root's tags with the same name.
 */
export function seo({
  title,
  description,
  path,
  noindex = false,
}: {
  title?: string;
  description: string;
  path: string;
  noindex?: boolean;
}) {
  const fullTitle = title ? `${title} · ${site.name}` : site.name;
  const url = absolute(path);
  const image = absolute(site.image);
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      ...(noindex ? [{ name: "robots", content: "noindex, follow" }] : []),
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: `${site.name}, ${site.jobTitle}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

// schema-dts types allow a bare string (a URL) wherever a Thing goes
type Node = Exclude<Thing, string>;

/** A typed JSON-LD block for the head's `scripts` */
export const jsonLd = (data: Node | { "@graph": Array<Node> }) => ({
  type: "application/ld+json",
  children: JSON.stringify({ "@context": "https://schema.org", ...data }),
});

/** Stable ids, so every page's structured data points at the same entities */
export const ids = {
  person: absolute("/#person"),
  website: absolute("/#website"),
} as const;

export const person = {
  "@type": "Person",
  "@id": ids.person,
  name: site.name,
  alternateName: site.nameTh,
  givenName: "Wongkraiwich",
  familyName: "Chuenchomphu",
  url: site.url,
  image: absolute("/profile.webp"),
  jobTitle: site.jobTitle,
  description: site.description,
  sameAs: Object.values(social),
} satisfies Person;

/** Sites we hand off to with a transition into an outline of their page */
export type Layout =
  | "github-profile"
  | "github-repo"
  | "linkedin-profile"
  | "npm-package";

export interface Destination {
  site: "GitHub" | "LinkedIn" | "npm";
  layout: Layout;
}

/** Which outline a link leads to, or null for sites we just open */
export function destinationFor(href: string): Destination | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\./, "");
  const parts = url.pathname.split("/").filter(Boolean);
  if (host === "github.com") {
    return {
      site: "GitHub",
      layout: parts.length >= 2 ? "github-repo" : "github-profile",
    };
  }
  if (host === "linkedin.com") {
    return { site: "LinkedIn", layout: "linkedin-profile" };
  }
  if (host === "npmjs.com" && parts[0] === "package") {
    return { site: "npm", layout: "npm-package" };
  }
  return null;
}

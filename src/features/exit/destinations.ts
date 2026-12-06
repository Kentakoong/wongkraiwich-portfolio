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

/** Colours of each site, roughly, so the outline reads as the place you're going */
interface Palette {
  /** Page background */
  bg: string;
  /** Cards and bars */
  surface: string;
  border: string;
  /** Placeholder blocks */
  bone: string;
  /** The shimmer that sweeps across them */
  shine: string;
  /** The site's brand colour */
  accent: string;
}

const palettes: Record<Destination["site"], { light: Palette; dark: Palette }> =
  {
    GitHub: {
      light: {
        bg: "#ffffff",
        surface: "#f6f8fa",
        border: "#d1d9e0",
        bone: "#eaeef2",
        shine: "rgb(255 255 255 / 0.7)",
        accent: "#1f883d",
      },
      dark: {
        bg: "#0d1117",
        surface: "#010409",
        border: "#3d444d",
        bone: "#151b23",
        shine: "rgb(255 255 255 / 0.06)",
        accent: "#238636",
      },
    },
    LinkedIn: {
      light: {
        bg: "#f4f2ee",
        surface: "#ffffff",
        border: "#e8e5df",
        bone: "#ebe9e4",
        shine: "rgb(255 255 255 / 0.7)",
        accent: "#0a66c2",
      },
      dark: {
        bg: "#000000",
        surface: "#1b1f23",
        border: "#38434f",
        bone: "#2a3036",
        shine: "rgb(255 255 255 / 0.06)",
        accent: "#71b7fb",
      },
    },
    // npm has no dark theme
    npm: {
      light: {
        bg: "#ffffff",
        surface: "#f7f7f7",
        border: "#e6e6e6",
        bone: "#eeeeee",
        shine: "rgb(255 255 255 / 0.7)",
        accent: "#cb3837",
      },
      dark: {
        bg: "#ffffff",
        surface: "#f7f7f7",
        border: "#e6e6e6",
        bone: "#eeeeee",
        shine: "rgb(255 255 255 / 0.7)",
        accent: "#cb3837",
      },
    },
  };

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

export const paletteFor = (site: Destination["site"], dark: boolean) =>
  palettes[site][dark ? "dark" : "light"];

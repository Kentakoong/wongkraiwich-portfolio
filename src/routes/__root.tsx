import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import { type ReactNode, useState } from "react";

import { GridLines } from "@/components/decor/GridLines";
import { ExitOverlay } from "@/features/exit/ExitOverlay";
import { NowPlaying } from "@/features/music/NowPlaying";
import { Footer } from "@/layouts/Footer";
import { Navbar } from "@/layouts/Navbar";
import { NotFound } from "@/layouts/NotFound";
import { ids, jsonLd, person, site } from "@/lib/seo";

// Inlined: a separate stylesheet would block the first paint for a round trip
import css from "@/styles.css?inline";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      // Fallbacks; each page sets its own
      { title: site.name },
      { name: "description", content: site.description },
      { name: "author", content: site.name },
      // The Thai spelling, so search engines link it to this site
      { name: "keywords", content: `${site.name}, ${site.nameTh}` },
      {
        name: "theme-color",
        content: "#ffffff",
        media: "(prefers-color-scheme: light)",
      },
      {
        name: "theme-color",
        content: "#000000",
        media: "(prefers-color-scheme: dark)",
      },
      {
        name: "robots",
        content:
          "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "application-name", content: site.name },
      { name: "apple-mobile-web-app-title", content: site.name },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { property: "og:site_name", content: site.name },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
    ],
    links: [
      // Versioned: browsers keep favicons long after the file changes
      { rel: "icon", href: "/favicon.ico?v=3", sizes: "48x48" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=3" },
      { rel: "manifest", href: "/site.webmanifest" },
      {
        rel: "alternate",
        type: "text/plain",
        href: "/llms.txt",
        title: "LLM summary",
      },
    ],
    styles: [{ children: css }],
    scripts: [
      jsonLd({
        "@graph": [
          {
            "@type": "WebSite",
            "@id": ids.website,
            url: site.url,
            name: site.name,
            description: site.description,
            inLanguage: "en",
            publisher: { "@id": ids.person },
          },
          person,
        ],
      }),
    ],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
  notFoundComponent: NotFound,
});

/** The HTML document. next-themes sets the class on <html> before paint. */
function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootLayout() {
  // One client per app, not per render
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <GridLines />
        <div className="relative flex min-h-dvh flex-col">
          <Navbar />
          <div className="flex-1">
            <Outlet />
          </div>
          <Footer />
        </div>
        <NowPlaying />
        <ExitOverlay />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

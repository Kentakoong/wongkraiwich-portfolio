import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({
      // Every page is static: prerender them all (following links from "/")
      // and write a sitemap. The output in dist/client works on any static host.
      // `projects.html` rather than `projects/index.html`, so hosts serve
      // /projects without a trailing-slash redirect (matching the canonicals).
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        autoSubfolderIndex: false,
      },
      sitemap: { enabled: true, host: "https://wongkraiwich.dev" },
      // Not linked from any page, so the crawler would miss them
      pages: [
        { path: "/tools", sitemap: { exclude: true } },
        { path: "/llms.txt", sitemap: { exclude: true } },
        { path: "/404", sitemap: { exclude: true } },
      ],
    }),
    viteReact(),
  ],
});

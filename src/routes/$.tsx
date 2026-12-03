import { createFileRoute } from "@tanstack/react-router";

import { NotFound } from "@/layouts/NotFound";
import { seo } from "@/lib/seo";

// Catches every URL with no page. Prerendered at /404 to 404.html, which
// static hosts serve for unknown URLs; it hydrates as this same route there.
export const Route = createFileRoute("/$")({
  head: () =>
    seo({
      title: "Page not found",
      description: "This page doesn't exist.",
      path: "/404",
      noindex: true,
    }),
  component: NotFound,
});

import { createFileRoute } from "@tanstack/react-router";

import { ExternalLink } from "@/components/action/ExternalLink";
import { socialProfiles } from "@/constants/social";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/tools")({
  head: () => ({
    ...seo({
      title: "Tools",
      description: "Tools are coming soon.",
      path: "/tools",
      noindex: true,
    }),
  }),
  component: ToolsPage,
});

function ToolsPage() {
  return (
    <main>
      <div className="section text-center">
        <h1 className="text-display">Coming soon.</h1>
        <p className="mx-auto mt-4 max-w-prose text-lead text-muted-foreground">
          In the meanwhile, you can check out my LinkedIn and GitHub profiles.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-2">
          {socialProfiles.map((link) => (
            <ExternalLink
              aria-label={link.label}
              className="group flex size-11 items-center justify-center"
              href={link.href}
              key={link.label}
            >
              <link.icon className="size-6 fill-muted-foreground transition-colors duration-200 group-hover:fill-foreground" />
            </ExternalLink>
          ))}
        </div>
      </div>
    </main>
  );
}

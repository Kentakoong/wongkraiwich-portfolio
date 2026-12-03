import { createFileRoute } from "@tanstack/react-router";

import { social } from "@/constants/social";
import { experiences } from "@/features/experiences/experiences";
import { projects } from "@/features/projects/projects";
import { absolute, site } from "@/lib/seo";

const year = (date: string | null) => (date ? date.slice(0, 4) : "present");

/** A plain-text summary for language models (https://llmstxt.org), from the same data as the pages */
const body = [
  `# ${site.name}`,
  "",
  `> ${site.description}`,
  "",
  `Name in Thai: ${site.nameTh}`,
  "",
  "## Pages",
  "",
  `- [Home](${absolute("/")}): introduction, selected work and recent roles`,
  `- [Work](${absolute("/projects")}): every project, with links`,
  `- [Experience](${absolute("/experiences")}): roles, research and communities`,
  "",
  "## Projects",
  "",
  ...projects.map((p) => {
    const link = p.links[0]?.url ?? absolute("/projects");
    return `- [${p.name}](${link}): ${p.tagline} (${p.tags.join(", ")})`;
  }),
  "",
  "## Experience",
  "",
  ...experiences.map(
    (e) =>
      `- ${e.role}, ${e.company} (${year(e.startDate)}–${year(e.endDate)}): ${e.description}`
  ),
  "",
  "## Contact",
  "",
  ...Object.entries(social).map(([name, url]) => `- ${name}: ${url}`),
  "",
].join("\n");

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(body, {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        }),
    },
  },
});

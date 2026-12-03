import { createFileRoute } from "@tanstack/react-router";

import { RevealText } from "@/components/text/RevealText";
import { experiences } from "@/features/experiences/experiences";
import { TimelineItem } from "@/features/experiences/TimelineItem";
import { ids, jsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/experiences")({
  head: () => ({
    ...seo({
      title: "Experience",
      description:
        "Roles, research and communities: Wongkraiwich Chuenchomphu's timeline.",
      path: "/experiences",
    }),
    scripts: [
      jsonLd({
        "@type": "Person",
        "@id": ids.person,
        // schema.org's Role pattern: Person → Role → Organization
        worksFor: experiences.map((exp) => ({
          "@type": "EmployeeRole",
          roleName: exp.role,
          startDate: exp.startDate,
          ...(exp.endDate && { endDate: exp.endDate }),
          description: exp.description,
          worksFor: { "@type": "Organization", name: exp.company },
        })),
      }),
    ],
  }),
  component: ExperiencesPage,
});

// Current roles first, then most recent start date
const sorted = experiences.toSorted((a, b) => {
  if (a.isCurrent !== b.isCurrent) return a.isCurrent ? -1 : 1;
  return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
});

function ExperiencesPage() {
  return (
    <main className="section">
      <header>
        <RevealText
          as="h1"
          className="max-w-[15ch] text-display"
          onLoad
          parts={[
            { text: "Experience." },
            {
              text: "Roles, research and communities.",
              className: "text-quiet",
            },
          ]}
        />
      </header>

      <ol className="mt-16 border-t border-separator">
        {sorted.map((exp) => (
          <li
            className="border-b border-separator"
            key={`${exp.company}-${exp.role}`}
          >
            <TimelineItem experience={exp} />
          </li>
        ))}
      </ol>
    </main>
  );
}

import { createFileRoute } from "@tanstack/react-router";

import { RevealText } from "@/components/text/RevealText";
import { groupByCompany } from "@/features/experiences/companies";
import { CompanyEntry } from "@/features/experiences/CompanyEntry";
import { ExperienceChart } from "@/features/experiences/ExperienceChart";
import { experiences } from "@/features/experiences/experiences";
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

const companies = groupByCompany(experiences);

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

      <div className="mt-16 md:mt-20">
        <ExperienceChart companies={companies} />
      </div>

      <div className="mt-12 divide-y divide-separator border-y border-separator md:mt-16">
        {companies.map((company) => (
          <CompanyEntry company={company} key={company.slug} />
        ))}
      </div>
    </main>
  );
}

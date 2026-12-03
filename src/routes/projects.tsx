import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { RevealText } from "@/components/text/RevealText";
import { ProjectRow } from "@/features/projects/ProjectRow";
import { projects, projectTags } from "@/features/projects/projects";
import { absolute, ids, jsonLd, seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects")({
  head: () => ({
    ...seo({
      title: "Work",
      description: "Apps, tools and research by Wongkraiwich Chuenchomphu.",
      path: "/projects",
    }),
    scripts: [
      jsonLd({
        "@type": "CollectionPage",
        url: absolute("/projects"),
        name: "Work",
        isPartOf: { "@id": ids.website },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((project, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "SoftwareSourceCode",
              name: project.name,
              description: project.tagline,
              dateCreated: project.startDate,
              keywords: project.tags.join(", "),
              ...(project.links[0] && { url: project.links[0].url }),
              author: { "@id": ids.person },
            },
          })),
        },
      }),
    ],
  }),
  component: ProjectsPage,
});

const views = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
] as const;

type View = (typeof views)[number]["id"];

function ProjectsPage() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [view, setView] = useState<View>("all");

  const filtered = projects.filter((project) => {
    const matchesTag = !selectedTag || project.tags.includes(selectedTag);
    const matchesView =
      view === "all" || project.status === "active" || project.status === "wip";
    return matchesTag && matchesView;
  });

  return (
    <main className="section">
      <header>
        <RevealText
          as="h1"
          className="max-w-[14ch] text-display"
          onLoad
          parts={[
            { text: "Work." },
            { text: "Apps, tools and research.", className: "text-quiet" },
          ]}
        />
      </header>

      <div className="mt-16 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Segmented control */}
        <fieldset
          aria-label="Project status"
          className="inline-flex w-fit rounded-full bg-surface p-0.5"
        >
          {views.map(({ id, label }) => (
            <button
              aria-pressed={view === id}
              className={cn(
                "min-h-9 min-w-20 rounded-full px-4 text-callout transition-colors duration-200",
                view === id
                  ? "bg-surface-raised text-foreground shadow-[0_1px_3px_rgb(0_0_0/0.12)] dark:bg-secondary"
                  : "text-muted-foreground hover:text-foreground"
              )}
              key={id}
              onClick={() => setView(id)}
              type="button"
            >
              {label}
            </button>
          ))}
        </fieldset>

        {/* Tag filter: one quiet row of the most shared tags */}
        <ul
          aria-label="Filter by technology"
          className="-mx-5 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 md:mx-0 md:px-0"
        >
          {projectTags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <li className="shrink-0" key={tag}>
                <button
                  aria-pressed={active}
                  className={cn(
                    "min-h-8 rounded-full px-3 text-caption transition-colors duration-200",
                    active
                      ? "bg-foreground text-background"
                      : "bg-surface text-muted-foreground hover:text-foreground"
                  )}
                  onClick={() => setSelectedTag(active ? null : tag)}
                  type="button"
                >
                  {tag}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <p
        aria-live="polite"
        className="mt-10 pb-3 text-caption text-tertiary-foreground"
      >
        {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        {selectedTag && ` using ${selectedTag}`}
      </p>

      {filtered.length > 0 ? (
        <ul className="border-t border-separator">
          {filtered.map((project) => (
            <li key={project.id}>
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="tile px-6 py-16 text-center">
          <p className="text-muted-foreground">Nothing matches that filter.</p>
          <button
            className="mx-auto link"
            onClick={() => {
              setSelectedTag(null);
              setView("all");
            }}
            type="button"
          >
            Clear filters
          </button>
        </div>
      )}
    </main>
  );
}

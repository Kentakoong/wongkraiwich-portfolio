import { ChevronRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { Project } from "../_types/project";

const statusLabel: Record<NonNullable<Project["status"]>, string | null> = {
  active: null,
  completed: "Completed",
  archived: "Archived",
  wip: "In progress",
};

/** One project as a disclosure row: scannable when closed, complete when open. */
export function ProjectRow({ project }: { project: Project }) {
  const status = project.status ? statusLabel[project.status] : null;
  const meta = [project.organization, status].filter(Boolean).join(" · ");
  const year = new Date(project.startDate).getFullYear();

  return (
    <details className="group border-separator border-b">
      <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr_auto] items-center gap-4 py-5 [&::-webkit-details-marker]:hidden">
        {project.iconUrl ? (
          <Image
            alt=""
            className="size-12 rounded-[22.5%]"
            height={96}
            src={project.iconUrl}
            width={96}
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex size-12 items-center justify-center rounded-[22.5%] bg-surface font-heading font-semibold text-muted-foreground text-subtitle"
          >
            {project.name.charAt(0).toUpperCase()}
          </span>
        )}
        <span className="min-w-0">
          <span className="block font-semibold text-[1.1875rem] leading-snug">
            {project.name}
          </span>
          <span className="block truncate text-callout text-muted-foreground">
            {project.tagline}
          </span>
        </span>
        <span className="flex items-center gap-4">
          <span className="hidden text-right text-caption text-tertiary-foreground sm:block">
            {meta && <span className="block">{meta}</span>}
            <span className="block tabular-nums">{year}</span>
          </span>
          <Plus
            aria-hidden="true"
            className="size-5 text-tertiary-foreground transition-transform duration-200 ease-apple group-open:rotate-45"
          />
        </span>
      </summary>

      <div className="pb-8 md:pl-16">
        <div className="max-w-2xl">
          <p className="text-muted-foreground">{project.description}</p>
          {project.highlights && project.highlights.length > 0 && (
            <ul className="mt-4 space-y-1.5 text-callout text-muted-foreground">
              {project.highlights.map((h) => (
                <li className="flex gap-3" key={h}>
                  <span
                    aria-hidden="true"
                    className="mt-[0.6em] size-1 shrink-0 rounded-full bg-tertiary-foreground"
                  />
                  {h}
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 text-caption text-tertiary-foreground">
            {project.tags.join(" · ")}
          </p>
          {project.links.length > 0 && (
            <div className="mt-1 flex flex-wrap gap-x-6">
              {project.links.map((link) => (
                <Link
                  className="link"
                  href={link.url}
                  key={link.url}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {link.title}
                  <ChevronRight aria-hidden="true" className="size-4" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </details>
  );
}

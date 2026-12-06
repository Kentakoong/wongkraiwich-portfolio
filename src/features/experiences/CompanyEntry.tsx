import { monthYear, useToday } from "@/lib/dates";
import { cn } from "@/lib/utils";

import type { Company } from "./companies";
import { calculateDuration } from "./duration";
import { Logo } from "./Logo";
import type { Experience } from "./types";

const range = (start: string, end: string | null) =>
  `${monthYear(start)} to ${end ? monthYear(end) : "Now"}`;

/** A green-ish pulse beside dates that run to today */
const Ongoing = () => (
  <span
    aria-hidden="true"
    className="relative mr-2 inline-flex size-2 align-middle"
  >
    <span className="absolute inset-0 animate-ping rounded-full bg-link/50" />
    <span className="relative size-2 rounded-full bg-link" />
  </span>
);

function Role({ role, showDates }: { role: Experience; showDates: boolean }) {
  const today = useToday();
  const end = role.isCurrent ? null : role.endDate;
  const meta = [
    role.type,
    showDates && range(role.startDate, end),
    showDates && calculateDuration(role.startDate, end ?? today),
  ].filter(Boolean);

  return (
    <section>
      <h3 className="text-subtitle text-balance">{role.role}</h3>
      {meta.length > 0 && (
        <p className="mt-0.5 text-callout text-muted-foreground">
          {meta.join(" · ")}
        </p>
      )}

      {role.achievements.length > 0 ? (
        <ul className="mt-4 max-w-[62ch] space-y-2 text-body text-muted-foreground">
          {role.achievements.map((item) => (
            <li
              className="relative pl-5 before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-tertiary-foreground"
              key={item}
            >
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 max-w-[62ch] text-body text-muted-foreground">
          {role.description}
        </p>
      )}

      {role.tags.length > 0 && (
        <ul aria-label="Skills" className="mt-5 flex flex-wrap gap-1.5">
          {role.tags.map((tag) => (
            <li
              className="rounded-full bg-surface px-2.5 py-1 text-caption text-muted-foreground"
              key={tag}
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/**
 * One organisation: who and when on the left (pinned while you read on wide
 * screens), what you did there on the right, newest role first.
 */
export function CompanyEntry({ company }: { company: Company }) {
  const today = useToday();
  const several = company.roles.length > 1;

  return (
    <article
      className="grid scroll-mt-28 gap-x-10 gap-y-6 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:py-16"
      id={company.slug}
    >
      <header className="flex items-start gap-4 md:sticky md:top-28 md:flex-col md:self-start md:pr-4">
        <Logo className="size-12" src={company.logoUrl} />
        <div className="min-w-0">
          <h2 className="text-callout font-semibold">{company.name}</h2>
          {company.location && (
            <p className="text-callout text-muted-foreground">
              {company.location}
            </p>
          )}
          <p
            className={cn(
              "mt-3 text-callout",
              company.isCurrent ? "text-link" : "text-muted-foreground"
            )}
          >
            {company.isCurrent && <Ongoing />}
            {range(company.start, company.end)}
          </p>
          <p className="text-caption text-tertiary-foreground">
            {calculateDuration(company.start, company.end ?? today)}
          </p>
        </div>
      </header>

      <div className="space-y-14">
        {company.roles.map((role) => (
          <Role key={role.role} role={role} showDates={several} />
        ))}
      </div>
    </article>
  );
}

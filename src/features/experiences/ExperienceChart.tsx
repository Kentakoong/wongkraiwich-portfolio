import type { CSSProperties } from "react";

import { monthYear, useToday, yearOf } from "@/lib/dates";
import { cn } from "@/lib/utils";

import type { Company } from "./companies";
import { Logo } from "./Logo";

/** An ISO day as months since year 0, with the day as a fraction */
const months = (iso: string) =>
  yearOf(iso) * 12 +
  Number(iso.slice(5, 7)) -
  1 +
  (Number(iso.slice(8, 10)) - 1) / 31;

/** "IBM Thailand (IBM Consulting)" → "IBM Thailand". Logos alone on phones. */
const shortName = (name: string) => name.replace(/\s*\(.*\)$/, "");

/**
 * Every role on one time axis, a row per organisation: a summary of the page
 * at a glance, and an index into it. Bars grow in from the left, ongoing ones
 * reach a "Now" rule.
 */
export function ExperienceChart({
  companies,
}: {
  companies: ReadonlyArray<Company>;
}) {
  const today = useToday();
  const firstYear = Math.min(...companies.map((c) => yearOf(c.start)));
  const lastYear = Math.max(
    yearOf(today),
    ...companies.map((c) => (c.end ? yearOf(c.end) : 0))
  );
  const years = Array.from(
    { length: lastYear - firstYear + 1 },
    (_, i) => firstYear + i
  );
  const from = firstYear * 12;
  const span = years.length * 12;
  /** Where a day sits across the axis, in % */
  const at = (iso: string) => ((months(iso) - from) / span) * 100;
  const now = at(today);

  // A faint rule at each new year, behind the bars
  const rules = {
    backgroundImage:
      "linear-gradient(to right, var(--separator) 1px, transparent 1px)",
    backgroundSize: `calc(100% / ${years.length}) 100%`,
  } satisfies CSSProperties;

  /** The rule at today, in the same cell as the bars */
  const nowRule = (
    <span
      aria-hidden="true"
      className="absolute inset-y-0 w-px bg-link/50"
      style={{ left: `${now}%` }}
    />
  );

  return (
    <figure className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:gap-x-10">
      <figcaption className="sr-only">Roles over time</figcaption>

      {/* "Now", above its rule */}
      <div className="relative col-start-2 h-7" style={rules}>
        <span
          className="absolute bottom-1.5 -translate-x-[calc(100%-0.5rem)] rounded-full bg-link px-2 py-px text-caption font-semibold text-white"
          style={{ left: `${now}%` }}
        >
          Now
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-0 h-1.5 w-px bg-link/50"
          style={{ left: `${now}%` }}
        />
      </div>

      {companies.map((company, row) => (
        <a
          aria-label={`${company.name}, ${monthYear(company.start)} to ${company.end ? monthYear(company.end) : "now"}`}
          className="group col-span-2 grid h-11 grid-cols-subgrid items-center"
          href={`#${company.slug}`}
          key={company.slug}
        >
          <span className="flex min-w-0 items-center gap-2.5 md:pr-4">
            <Logo className="size-6" src={company.logoUrl} />
            <span className="truncate text-callout text-muted-foreground transition-colors duration-200 group-hover:text-foreground max-sm:sr-only">
              {shortName(company.name)}
            </span>
          </span>
          <span aria-hidden="true" className="relative h-full" style={rules}>
            {nowRule}
            {company.roles.map((role) => {
              const left = at(role.startDate);
              const right =
                role.endDate && !role.isCurrent ? at(role.endDate) : now;
              const ongoing = right === now;
              return (
                <span key={role.role}>
                  <span
                    className={cn(
                      "absolute top-1/2 h-2 origin-left -translate-y-1/2 animate-[bar-grow_1s_cubic-bezier(0.22,1,0.36,1)_both] rounded-full transition-colors duration-200",
                      company.isCurrent
                        ? "bg-link"
                        : "bg-foreground/30 group-hover:bg-foreground/60"
                    )}
                    style={{
                      left: `${left}%`,
                      // A hair apart from the next role at the same place
                      width: `max(6px, calc(${right - left}% - 2px))`,
                      animationDelay: `${250 + row * 90}ms`,
                    }}
                  />
                  {ongoing && (
                    <span
                      className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 animate-[bar-dot_500ms_ease-out_both] rounded-full bg-link ring-4 ring-link/20"
                      style={{
                        left: `${right}%`,
                        animationDelay: `${1000 + row * 90}ms`,
                      }}
                    />
                  )}
                </span>
              );
            })}
          </span>
        </a>
      ))}

      {/* Years along the bottom, every other one on small screens */}
      <div
        aria-hidden="true"
        className="relative col-start-2 mt-1 h-6 border-t border-separator"
      >
        {years.map((year, i) => (
          <span
            className={cn(
              "absolute top-1.5 pl-1.5 text-caption text-tertiary-foreground tabular-nums",
              i % 2 === 1 && "max-sm:hidden"
            )}
            key={year}
            style={{ left: `${(i / years.length) * 100}%` }}
          >
            {year}
          </span>
        ))}
      </div>
    </figure>
  );
}

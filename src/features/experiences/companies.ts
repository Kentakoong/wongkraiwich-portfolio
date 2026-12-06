import type { Experience } from "./types";

/** Roles at one organisation, newest first */
export interface Company {
  name: string;
  /** Anchor for the page, e.g. "line-man-wongnai" */
  slug: string;
  logoUrl?: string;
  location?: string;
  roles: Array<Experience>;
  /** Earliest start, as an ISO day */
  start: string;
  /** Latest end as an ISO day, or null while a role is ongoing */
  end: string | null;
  isCurrent: boolean;
}

/** When the newest role at a place began */
const latest = (c: Company) => c.roles[0]?.startDate ?? "";

const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/[^a-z\d]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * Roles grouped by organisation. Places you're still at come first, then the
 * most recent start, the same order as each place's roles.
 */
export function groupByCompany(experiences: ReadonlyArray<Experience>) {
  const byName = new Map<string, Array<Experience>>();
  for (const exp of experiences) {
    byName.set(exp.company, [...(byName.get(exp.company) ?? []), exp]);
  }
  const companies: Array<Company> = [...byName].map(([name, roles]) => {
    const sorted = roles.toSorted((a, b) =>
      b.startDate.localeCompare(a.startDate)
    );
    const isCurrent = roles.some((r) => r.isCurrent || !r.endDate);
    const ends = roles.map((r) => r.endDate ?? "");
    return {
      name,
      slug: slugify(name),
      logoUrl: sorted.find((r) => r.logoUrl)?.logoUrl,
      location: sorted[0]?.location,
      roles: sorted,
      start: roles.map((r) => r.startDate).toSorted()[0] ?? "",
      end: isCurrent ? null : (ends.toSorted().at(-1) ?? null),
      isCurrent,
    };
  });
  return companies.toSorted((a, b) => {
    if (a.isCurrent !== b.isCurrent) return a.isCurrent ? -1 : 1;
    return latest(b).localeCompare(latest(a));
  });
}

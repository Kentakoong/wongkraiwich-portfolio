import Image from "next/image";

import { cn } from "@/lib/utils";

import type { Experience } from "../_types/experience";
import { calculateDuration } from "../_utils/calculateDuration";

const monthYear = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

export function TimelineItem({ experience }: { experience: Experience }) {
  const remoteLogo = experience.logoUrl?.startsWith("http") ?? false;
  const { isCurrent } = experience;
  const meta = [experience.company, experience.type, experience.location]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="grid gap-x-10 gap-y-3 py-10 md:grid-cols-[10rem_1fr]">
      <div className="text-callout">
        <p className={isCurrent ? "text-link" : "text-muted-foreground"}>
          {monthYear(experience.startDate)}
          {" to "}
          {isCurrent || !experience.endDate
            ? "Now"
            : monthYear(experience.endDate)}
        </p>
        <p className="text-caption text-tertiary-foreground">
          {calculateDuration(experience.startDate, experience.endDate)}
        </p>
      </div>

      <div className="grid grid-cols-[2.5rem_1fr] gap-x-4">
        {experience.logoUrl ? (
          <Image
            alt=""
            className={cn(
              "mt-1 size-10 rounded-[22.5%] bg-white object-contain ring-1 ring-separator/60",
              // Local logos are transparent wordmarks: inset them in the tile
              !remoteLogo && "px-1"
            )}
            height={80}
            src={
              // GitHub avatars take a size; local logos are already small
              remoteLogo ? `${experience.logoUrl}?s=80` : experience.logoUrl
            }
            width={80}
          />
        ) : (
          <span
            aria-hidden="true"
            className="mt-1 size-10 rounded-[22.5%] bg-surface"
          />
        )}
        <div className="min-w-0">
          <h2 className="text-subtitle">{experience.role}</h2>
          <p className="mt-0.5 text-callout text-muted-foreground">{meta}</p>

          {experience.achievements.length > 0 ? (
            <ul className="mt-4 max-w-2xl list-disc space-y-1.5 pl-5 text-callout text-muted-foreground marker:text-tertiary-foreground">
              {experience.achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 max-w-2xl text-callout text-muted-foreground">
              {experience.description}
            </p>
          )}

          {experience.tags.length > 0 && (
            <p className="mt-4 text-caption text-tertiary-foreground">
              {experience.tags.join(" · ")}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

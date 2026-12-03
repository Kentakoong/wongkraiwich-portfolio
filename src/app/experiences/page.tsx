import { RevealText } from "@/components/text/RevealText";

import { TimelineItem } from "./_components/TimelineItem";
import { experiences } from "./_constants/experiences";

// Current roles first, then most recent start date
const sorted = [...experiences].sort((a, b) => {
  if (a.isCurrent !== b.isCurrent) return a.isCurrent ? -1 : 1;
  return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
});

export default function ExperiencesPage() {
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

      <ol className="mt-16 border-separator border-t">
        {sorted.map((exp) => (
          <li
            className="border-separator border-b"
            key={`${exp.company}-${exp.role}`}
          >
            <TimelineItem experience={exp} />
          </li>
        ))}
      </ol>
    </main>
  );
}

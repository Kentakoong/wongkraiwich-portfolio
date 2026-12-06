import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { ExternalLink } from "@/components/action/ExternalLink";
import { RevealText } from "@/components/text/RevealText";
import { social } from "@/constants/social";
import { experiences } from "@/features/experiences/experiences";
import { CalculatorFace } from "@/features/home/CalculatorFace";
import { ForgeScene } from "@/features/home/ForgeScene";
import { PhoneShot, SectionHeading, Tile } from "@/features/home/Tile";
import { TypedDemo } from "@/features/home/TypedDemo";
import { projectTags } from "@/features/projects/projects";
import { yearOf } from "@/lib/dates";
import { ids, jsonLd, seo, site } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    ...seo({ description: site.description, path: "/" }),
    scripts: [
      jsonLd({
        "@type": "ProfilePage",
        url: site.url,
        name: site.name,
        isPartOf: { "@id": ids.website },
        mainEntity: { "@id": ids.person, knowsAbout: projectTags },
      }),
    ],
  }),
  component: HomePage,
});

/** The four latest roles, newest first */
const recent = experiences
  .toSorted((a, b) => +new Date(b.startDate) - +new Date(a.startDate))
  .slice(0, 4);

const year = (date: string | null) => (date ? yearOf(date) : "Now");

function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="section pt-20 md:pt-32">
        <div className="flex items-center gap-3">
          <img
            alt=""
            className="size-11 rounded-full object-cover"
            fetchPriority="high"
            height={44}
            src="/profile.webp"
            width={44}
          />
          {/* Fills the row: Safari sizes a shrink-to-fit box a hair narrower than its text, which wrapped "Bangkok" */}
          <p className="min-w-0 flex-1 text-callout leading-tight">
            <span className="font-semibold">Wongkraiwich Chuenchomphu</span>
            <br />
            <span className="text-muted-foreground">
              Kenta · {/* Keep the role on one line on narrow screens */}
              <span className="whitespace-nowrap">Frontend engineer</span>,
              Bangkok
            </span>
          </p>
        </div>
        <RevealText
          as="h1"
          className="mt-10 max-w-[17ch] text-display"
          onLoad
          parts={[
            { text: "Interfaces that feel quick." },
            { text: "And stay correct.", className: "block text-quiet" },
          ]}
        />
        <p className="mt-8 max-w-[34rem] text-lead text-muted-foreground">
          I build with React and strict TypeScript. I also ship Swift apps for
          Apple platforms, and Go services when a frontend needs a backend.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link className="btn-primary" to="/projects">
            See the work
            <ChevronRight aria-hidden="true" />
          </Link>
          <Link className="link" to="/experiences">
            Experience
            <ChevronRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      {/* Frontend work */}
      <SectionHeading
        quiet="Open source that keeps frontends typed."
        title="Frontend work."
      />
      <div className="tiles">
        <Tile
          className="md:col-span-2"
          eyebrow="Open source"
          line="Type-safe i18n for React and Next.js. Misspell a key and tsc catches it, with no codegen."
          links={[
            {
              label: "GitHub",
              href: "https://github.com/Kentakoong/typedintl",
            },
          ]}
          title="typedintl"
          tone="dark"
        >
          <div className="mt-10 w-full px-4 pb-12 md:pb-16">
            <TypedDemo />
          </div>
        </Tile>
        <Tile
          className="group/forge @container relative"
          eyebrow="OpenMirai"
          line="OpenAPI in, typed HTTP callers out. Headless, so you own the fetch."
          links={[
            {
              label: "npm",
              href: "https://www.npmjs.com/package/@openmirai/typeforge",
            },
            { label: "GitHub", href: "https://github.com/openmirai/typeforge" },
          ]}
          title="typeforge"
        >
          <ForgeScene />
        </Tile>
        <Tile
          eyebrow="OpenMirai"
          line="Scientific, graphing and statistics modes in one reusable React component."
          links={[
            { label: "Try it", href: "https://calculator.openmirai.dev/" },
            {
              label: "GitHub",
              href: "https://github.com/openmirai/mirai-scientific-calculator",
            },
          ]}
          title="Mirai Calculator"
        >
          <CalculatorFace />
        </Tile>
      </div>

      {/* Music */}
      <SectionHeading
        quiet="Apps for people who listen closely."
        title="The audiophile side."
      />
      <div className="tiles">
        <Tile
          className="md:col-span-2"
          eyebrow="Open source · macOS"
          line="Your music, quietly visualized in the menu bar."
          links={[{ label: "Website", href: "https://musicbar.inedible.dev/" }]}
          title="MusicBar"
          tone="dark"
        >
          <div className="relative mt-10 h-56 w-full sm:h-80 md:h-[26rem]">
            <img
              alt="MusicBar showing album art and playback controls in the macOS menu bar"
              className="absolute top-0 left-1/2 w-[38rem] max-w-none -translate-x-1/2 sm:w-[48rem] md:w-[56rem]"
              decoding="async"
              height={591}
              loading="lazy"
              sizes="(min-width: 768px) 56rem, (min-width: 640px) 48rem, 38rem"
              src="/projects/musicbar/preview-896.webp"
              srcSet="/projects/musicbar/preview-896.webp 896w, /projects/musicbar/preview-1344.webp 1344w, /projects/musicbar/preview-1792.webp 1792w"
              width={896}
            />
          </div>
        </Tile>
        <Tile
          eyebrow="WWDC22 Swift Student Challenge winner"
          line="A virtual mixer light enough for your first session."
          links={[
            { label: "GitHub", href: "https://github.com/inedible-dev/mixr" },
          ]}
          title="mixr"
        >
          <PhoneShot
            alt="mixr channel strips with level meters and faders"
            src="/projects/mixr/preview.webp"
          />
        </Tile>
        <Tile
          eyebrow="WWDC23 Swift Student Challenge winner"
          line="Make Siri sing your favorite song."
          links={[
            {
              label: "GitHub",
              href: "https://github.com/inedible-dev/sirisings",
            },
          ]}
          title="DubDubSings"
          tone="dark"
        >
          <PhoneShot
            alt="DubDubSings lyric lines with timing for each phrase"
            src="/projects/sirisings/preview.webp"
          />
        </Tile>
      </div>

      {/* Experience preview */}
      <SectionHeading quiet="Most recent first." title="Where I've worked." />
      <section className="section pt-0 md:pt-0">
        <ol className="border-t border-separator">
          {recent.map((exp) => (
            <li
              className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-b border-separator py-5"
              key={`${exp.company}-${exp.role}`}
            >
              <div>
                <p className="font-semibold">{exp.company}</p>
                <p className="text-callout text-muted-foreground">{exp.role}</p>
              </div>
              <p className="text-callout text-tertiary-foreground tabular-nums">
                {year(exp.startDate)}
                {year(exp.startDate) !== year(exp.endDate) &&
                  ` to ${year(exp.endDate)}`}
              </p>
            </li>
          ))}
        </ol>
        <Link className="mt-4 link" to="/experiences">
          Full timeline
          <ChevronRight aria-hidden="true" className="size-4" />
        </Link>
      </section>

      {/* Contact */}
      <section className="section text-center">
        <RevealText
          className="mx-auto max-w-[16ch] text-headline"
          parts={[
            { text: "Have something worth building?" },
            { text: "Let's talk.", className: "text-quiet" },
          ]}
        />
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <ExternalLink className="btn-primary" href={social.linkedin}>
            Message on LinkedIn
            <ChevronRight aria-hidden="true" />
          </ExternalLink>
          <ExternalLink className="link" href={social.github}>
            GitHub
            <ChevronRight aria-hidden="true" className="size-4" />
          </ExternalLink>
        </div>
      </section>
    </main>
  );
}

import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { RevealText } from "@/components/text/RevealText";
import { cn } from "@/lib/utils";

import { experiences } from "../experiences/_constants/experiences";

import { ForgeScene } from "./_components/ForgeScene";
import { TypedDemo } from "./_components/TypedDemo";

const recent = [...experiences]
  .sort((a, b) => +new Date(b.startDate) - +new Date(a.startDate))
  .slice(0, 4);

const year = (date: string | null) =>
  date ? new Date(date).getFullYear() : "Now";

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="section pt-20 md:pt-32">
        <div className="flex items-center gap-3">
          <Image
            alt=""
            className="size-11 rounded-full object-cover"
            height={88}
            priority
            src="/profile.jpg"
            width={88}
          />
          <p className="text-callout leading-tight">
            <span className="font-semibold">Wongkraiwich Chuenchomphu</span>
            <br />
            <span className="text-muted-foreground">
              Kenta · Frontend engineer, Bangkok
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
          I build with React, Next.js and strict TypeScript. I also ship Swift
          apps for Apple platforms, and Go services when a frontend needs a
          backend.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link className="btn-primary" href="/projects">
            See the work
            <ChevronRight aria-hidden="true" />
          </Link>
          <Link className="link" href="/experiences">
            Experience
            <ChevronRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      {/* Frontend work */}
      <Heading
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
      <Heading
        quiet="Apps for people who listen closely."
        title="The audiophile side."
      />
      <div className="tiles">
        <Tile
          className="md:col-span-2"
          eyebrow="Open source · macOS"
          line="Your music, quietly visualized in the menu bar."
          links={[
            { label: "Learn more", href: "https://musicbar.inedible.dev/" },
          ]}
          title="MusicBar"
          tone="dark"
        >
          <div className="relative mt-10 h-56 w-full sm:h-80 md:h-[26rem]">
            <Image
              alt="MusicBar showing album art and playback controls in the macOS menu bar"
              className="absolute top-0 left-1/2 w-[38rem] max-w-none -translate-x-1/2 sm:w-[48rem] md:w-[56rem]"
              height={1350}
              sizes="(min-width: 768px) 56rem, 38rem"
              src="/projects/musicbar/alpha-preview.png"
              width={2048}
            />
          </div>
        </Tile>
        <Tile
          eyebrow="WWDC22 Swift Student Challenge winner"
          line="A virtual mixer light enough for your first session."
          links={[
            {
              label: "GitHub",
              href: "https://github.com/inedible-dev/mixr",
            },
          ]}
          title="mixr"
        >
          <PhoneShot
            alt="mixr channel strips with level meters and faders"
            src="/projects/mixr/preview.png"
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
            src="/projects/sirisings/preview.png"
          />
        </Tile>
      </div>

      {/* Experience preview */}
      <Heading quiet="Most recent first." title="Where I've worked." />
      <section className="section pt-0 md:pt-0">
        <ol className="border-separator border-t">
          {recent.map((exp) => (
            <li
              className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-separator border-b py-5"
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
        <Link className="link mt-4" href="/experiences">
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
          <Link
            className="btn-primary"
            href="https://www.linkedin.com/in/wongkraiwich"
            rel="noopener noreferrer"
            target="_blank"
          >
            Message on LinkedIn
            <ChevronRight aria-hidden="true" />
          </Link>
          <Link
            className="link"
            href="https://github.com/kentakoong"
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
            <ChevronRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}

function Heading({ title, quiet }: { title: string; quiet: string }) {
  return (
    <div className="section pb-10 md:pb-14">
      <RevealText
        className="max-w-[20ch] text-headline"
        parts={[{ text: title }, { text: quiet, className: "text-quiet" }]}
      />
    </div>
  );
}

interface TileProps {
  title: string;
  eyebrow: string;
  line: string;
  links: Array<{ label: string; href: string }>;
  tone?: "light" | "dark";
  className?: string;
  children?: ReactNode;
}

/** Product tile: centered copy up top, the thing itself below, cropped by the tile edge. */
function Tile({
  title,
  eyebrow,
  line,
  links,
  tone = "light",
  className,
  children,
}: TileProps) {
  return (
    <article
      className={cn(
        "tile flex min-h-[34rem] flex-col items-center overflow-hidden px-6 pt-12 text-center text-foreground md:pt-16",
        tone === "dark" && "dark",
        className
      )}
    >
      <p className="eyebrow text-caption">{eyebrow}</p>
      <h3 className="mt-2 text-title">{title}</h3>
      <p className="mt-3 max-w-md text-muted-foreground">{line}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-x-6">
        {links.map((link) => (
          <Link
            aria-label={`${link.label}: ${title}`}
            className="link"
            href={link.href}
            key={link.href}
            rel="noopener noreferrer"
            target="_blank"
          >
            {link.label}
            <ChevronRight aria-hidden="true" className="size-4" />
          </Link>
        ))}
      </div>
      {children}
    </article>
  );
}

function PhoneShot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative mt-10 h-72 w-full md:h-80">
      <Image
        alt={alt}
        className="absolute top-0 left-1/2 w-60 max-w-none -translate-x-1/2 md:w-64"
        height={4147}
        sizes="16rem"
        src={src}
        width={2048}
      />
    </div>
  );
}

function CalculatorFace() {
  return (
    <div className="mt-auto w-full max-w-sm pt-10 pb-10">
      <div className="rounded-xl bg-surface-raised p-5 text-right">
        <p className="font-mono text-callout text-tertiary-foreground">
          sin(π/2) + √16
        </p>
        <p className="mt-1 font-heading font-light text-5xl tabular-nums tracking-tight">
          5
        </p>
      </div>
      <div
        aria-hidden="true"
        className="mt-2 grid grid-cols-4 gap-2 font-medium text-callout"
      >
        {["sin", "cos", "tan", "÷", "7", "8", "9", "×"].map((k) => (
          <span
            className={cn(
              "flex h-10 items-center justify-center rounded-lg",
              k === "÷" || k === "×"
                ? "bg-accent-blue text-white"
                : "bg-surface-raised text-muted-foreground"
            )}
            key={k}
          >
            {k}
          </span>
        ))}
      </div>
    </div>
  );
}

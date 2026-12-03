import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import { ExternalLink } from "@/components/action/ExternalLink";
import { RevealText } from "@/components/text/RevealText";
import { cn } from "@/lib/utils";

/** Two-tone section heading: the statement, then a quieter follow-up. */
export function SectionHeading({
  title,
  quiet,
}: {
  title: string;
  quiet: string;
}) {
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
export function Tile({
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
        "flex min-h-[34rem] flex-col items-center overflow-hidden tile px-6 pt-12 text-center text-foreground md:pt-16",
        tone === "dark" && "dark",
        className
      )}
    >
      <p className="eyebrow text-caption">{eyebrow}</p>
      <h3 className="mt-2 text-title">{title}</h3>
      <p className="mt-3 max-w-md text-muted-foreground">{line}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-x-6">
        {links.map((link) => (
          <ExternalLink
            aria-label={`${link.label}: ${title}`}
            className="link"
            href={link.href}
            key={link.href}
          >
            {link.label}
            <ChevronRight aria-hidden="true" className="size-4" />
          </ExternalLink>
        ))}
      </div>
      {children}
    </article>
  );
}

/** An iPhone screenshot standing in the tile, cropped by its bottom edge. */
/** A phone screenshot. `src` is the 512px WebP; a 448px one sits beside it as `-448.webp`. */
export function PhoneShot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative mt-10 h-72 w-full md:h-80">
      <img
        alt={alt}
        className="absolute top-0 left-1/2 w-60 max-w-none -translate-x-1/2 md:w-64"
        decoding="async"
        height={1037}
        loading="lazy"
        sizes="(min-width: 768px) 16rem, 15rem"
        src={src}
        srcSet={`${src.replace(/\.webp$/, "-448.webp")} 448w, ${src} 512w`}
        width={512}
      />
    </div>
  );
}

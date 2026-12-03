import type { CSSProperties } from "react";

import { Tok } from "@/components/code/Tok";
import { OpenAPI } from "@/components/icons/tech/OpenAPI";
import { TypeScript } from "@/components/icons/tech/TypeScript";

const tokens = ["{ }", "<T>", "?:", "=>", "200"];

/**
 * typeforge's tile art: spec in, types out, and the mascot peeking in from the
 * tile's right edge. The tile must carry `group/forge relative @container`:
 * it is the hover target and the positioning box, so this adds no height.
 * Hovering it slides the mascot in and lets a few tokens float off; touch
 * screens (no hover) show the mascot leaning in. Nothing shakes; motion is a
 * slow ease-out.
 *
 * Sizes: --m is the mascot width. The cards stay centred while there is room
 * and otherwise step left to leave a --gutter for the mascot.
 */
export function ForgeScene() {
  return (
    <div className="mt-auto ml-[max(0px,min((100%_-_var(--w))/2,100%_-_var(--w)_-_var(--gutter)))] w-(--w) self-start pt-10 pb-10 text-left font-mono text-caption [--gutter:5rem] [--m:clamp(7.5rem,22cqw,10rem)] [--w:min(24rem,100%_-_var(--gutter))]">
      <div className="relative z-10 rounded-xl bg-surface-raised p-4 text-muted-foreground">
        <span className="flex items-center gap-1.5 text-tertiary-foreground">
          <OpenAPI className="size-3.5 text-[#6ba539]" />
          openapi.yaml
        </span>
        <p className="mt-2">
          <Tok k="keyword">GET</Tok> <Tok k="string">/users/</Tok>
          <Tok k="punct">{"{"}</Tok>
          <Tok k="prop">id</Tok>
          <Tok k="punct">{"}"}</Tok>
        </p>
      </div>
      <div
        aria-hidden="true"
        className="relative mx-auto h-6 w-px bg-separator after:absolute after:top-0 after:left-1/2 after:size-[5px] after:-translate-x-1/2 after:rounded-full after:bg-link after:opacity-0 group-hover/forge:after:animate-forge-flow"
      />
      <div className="relative z-10 rounded-xl bg-surface-raised p-4 text-muted-foreground">
        <span className="flex items-center gap-1.5 text-tertiary-foreground">
          <TypeScript className="size-3.5 text-[#3178c6]" />
          generated.ts
        </span>
        <p className="mt-2 text-foreground">
          <Tok k="fn">getUser</Tok>
          <Tok k="punct">(</Tok>id<Tok k="punct">: </Tok>
          <Tok k="keyword">string</Tok>
          <Tok k="punct">): </Tok>
          <Tok k="type">Promise</Tok>
          <Tok k="punct">&lt;</Tok>
          <Tok k="type">User</Tok>
          <Tok k="punct">&gt;</Tok>
        </p>
      </div>

      {/* Positioned against the tile, not this column, so it adds no height */}
      <div aria-hidden="true">
        {tokens.map((t, i) => (
          <span
            className="pointer-events-none absolute right-[calc(var(--m)_*_0.25_+_var(--n)_*_1.6rem)] bottom-[calc(var(--m)_*_0.85)] font-medium text-muted-foreground opacity-0 group-hover/forge:animate-forge-token"
            key={t}
            // Per-token index: spaces the tokens out and staggers the float
            style={{ "--n": i } as CSSProperties}
          >
            {t}
          </span>
        ))}
        <div className="absolute right-0 bottom-0 origin-bottom-right translate-x-[64%] translate-y-[6%] -rotate-24 transition-[translate,rotate] duration-1100 ease-forge group-hover/forge:translate-x-[10%] group-hover/forge:-rotate-6 [@media(hover:none)]:translate-x-[14%] [@media(hover:none)]:-rotate-8">
          <img
            alt=""
            className="w-(--m)"
            decoding="async"
            height={320}
            loading="lazy"
            sizes="(min-width: 768px) 10rem, 7.5rem"
            src="/projects/typeforge/mascot.webp"
            srcSet="/projects/typeforge/mascot-160.webp 160w, /projects/typeforge/mascot-240.webp 240w, /projects/typeforge/mascot.webp 320w"
            width={320}
          />
        </div>
      </div>
    </div>
  );
}

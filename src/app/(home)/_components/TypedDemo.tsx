"use client";

import { Check } from "lucide-react";
import { useState } from "react";

import { Tok } from "@/components/code/Tok";
import { cn } from "@/lib/utils";

const keys = ["nav.home", "nav.hom"] as const;

/** typedintl in one gesture: pick a key, watch the type checker answer. */
export function TypedDemo() {
  const [key, setKey] = useState<(typeof keys)[number]>("nav.hom");
  const broken = key !== "nav.home";

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div
        aria-label="Translation key"
        className="mx-auto mb-5 flex w-fit rounded-full bg-white/10 p-0.5"
        role="group"
      >
        {keys.map((k) => (
          <button
            aria-pressed={key === k}
            className={cn(
              "min-h-9 rounded-full px-4 font-mono text-caption transition-colors duration-200",
              key === k
                ? "bg-white text-black"
                : "text-white/70 hover:text-white"
            )}
            key={k}
            onClick={() => setKey(k)}
            type="button"
          >
            &quot;{k}&quot;
          </button>
        ))}
      </div>

      <figure className="overflow-hidden rounded-xl bg-[#1d1d1f] text-left font-mono text-[0.8125rem] leading-relaxed ring-1 ring-white/10">
        <div className="flex items-center gap-1.5 border-white/10 border-b px-4 py-3">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="ml-3 text-white/40">app/nav.tsx</span>
        </div>
        <pre className="overflow-x-auto px-5 py-4 text-white/85">
          {/* Colours come from the --syntax-* tokens; this tile is always dark */}
          <code>
            <Tok k="keyword">const</Tok> t <Tok k="punct">=</Tok>{" "}
            <Tok k="fn">useT</Tok>
            <Tok k="punct">();</Tok>
            {"\n\n"}
            <Tok k="punct">&lt;</Tok>
            <Tok k="type">Link</Tok> <Tok k="prop">href</Tok>
            <Tok k="punct">=</Tok>
            <Tok k="string">&quot;/&quot;</Tok>
            <Tok k="punct">&gt;</Tok>
            {"\n  "}
            <Tok k="punct">{"{"}</Tok>
            <Tok k="fn">t</Tok>
            <Tok k="punct">(</Tok>
            <Tok
              className={cn(
                broken &&
                  "underline decoration-[#ff453a] decoration-wavy underline-offset-4"
              )}
              k="string"
            >
              &quot;{key}&quot;
            </Tok>
            <Tok k="punct">){"}"}</Tok>
            {"\n"}
            <Tok k="punct">&lt;/</Tok>
            <Tok k="type">Link</Tok>
            <Tok k="punct">&gt;</Tok>
          </code>
        </pre>
        <figcaption
          aria-live="polite"
          className="min-h-[5.5rem] border-white/10 border-t px-5 py-4"
        >
          {broken ? (
            <p className="text-white/60">
              <span className="text-[#ff453a]">error TS2345</span> Argument of
              type &apos;&quot;nav.hom&quot;&apos; is not assignable to
              parameter of type &apos;&quot;cart&quot; | &quot;greeting&quot; |
              &quot;nav.home&quot;&apos;.
            </p>
          ) : (
            <p className="flex items-center gap-2 text-white/60">
              <Check aria-hidden="true" className="size-4 text-[#30d158]" />
              Found 0 errors. Every key and parameter checks out.
            </p>
          )}
        </figcaption>
      </figure>
    </div>
  );
}

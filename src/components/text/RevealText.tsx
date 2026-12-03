"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

interface Part {
  text: string;
  /** e.g. "text-quiet" for the second half of a two-tone heading */
  className?: string;
}

/**
 * A heading whose letters rise in, one after another, the first time it is
 * seen. `onLoad` headings (top of the page) animate from first paint with
 * CSS alone. The rest are hidden only once we know they are below the fold,
 * so nothing flashes. Screen readers get the plain text.
 */
export function RevealText({
  as: Tag = "h2",
  parts,
  className,
  onLoad = false,
}: {
  as?: "h1" | "h2";
  parts: Array<Part>;
  className?: string;
  onLoad?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [state, setState] = useState<"idle" | "pending" | "in" | "load">(
    onLoad ? "load" : "idle"
  );

  useEffect(() => {
    const el = ref.current;
    if (onLoad || !el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("in");
          io.disconnect();
        } else {
          setState((s) => (s === "idle" ? "pending" : s));
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [onLoad]);

  const total = parts.reduce((n, p) => n + p.text.replace(/\s/g, "").length, 0);
  // Long headings stagger tighter so every one finishes in about a second
  const step = `${Math.min(24, Math.round(900 / Math.max(total, 1)))}ms`;
  let index = 0;

  return (
    <Tag
      className={cn("group/reveal", className)}
      data-reveal={state}
      ref={ref}
      style={{ "--step": step } as CSSProperties}
    >
      <span className="sr-only">{parts.map((p) => p.text).join(" ")}</span>
      <span aria-hidden="true">
        {parts.map((part, p) => (
          <span className={cn(part.className)} key={`${p}-${part.text}`}>
            {part.text.split(/(\s+)/).map((token, t) =>
              /^\s+$/.test(token) || token === "" ? (
                token
              ) : (
                <span
                  className="inline-block whitespace-nowrap"
                  key={`${t}-${token}`}
                >
                  {Array.from(token).map((ch, c) => (
                    <span
                      className="inline-block group-data-[reveal=in]/reveal:animate-letter-in group-data-[reveal=load]/reveal:animate-letter-in group-data-[reveal=pending]/reveal:opacity-0"
                      key={`${c}-${ch}`}
                      style={{ "--i": index++ } as CSSProperties}
                    >
                      {ch}
                    </span>
                  ))}
                </span>
              )
            )}
            {p < parts.length - 1 && " "}
          </span>
        ))}
      </span>
    </Tag>
  );
}

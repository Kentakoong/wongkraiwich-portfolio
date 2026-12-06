import { useLocation } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/** Where each rule sits across the 980px column. The quarter lines only show from `sm` up. */
const lines = [
  "left-0",
  "hidden left-1/4 sm:block",
  "left-1/2",
  "hidden left-3/4 sm:block",
  "left-full",
];

/** How far (px) from a rule the pointer can be and still light it. */
const REACH = 300;

/**
 * Faint column rules behind the page, on the same 980px column as the text.
 * Near the pointer, a stretch of each rule glows along the line itself,
 * brighter the closer you are. The motion is all easing in CSS.
 *
 * On a page change the rules redraw: the old ones wipe away (styles.css) and
 * these draw down from the top, one after another from the left.
 */
export function GridLines() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const pathname = useLocation({ select: (location) => location.pathname });
  const firstPath = useRef(pathname);

  useEffect(() => {
    // Not on first load, only when the page changes
    if (pathname === firstPath.current) return;
    firstPath.current = "";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lineRefs.current.forEach((line, i) => {
      line?.animate(
        [
          { transform: "scaleY(0)", transformOrigin: "top" },
          { transform: "scaleY(1)", transformOrigin: "top" },
        ],
        {
          duration: 900,
          delay: 120 + i * 70,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "backwards",
        }
      );
    });
  }, [pathname]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !window.matchMedia("(hover: hover)").matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      root.style.setProperty("--my", `${y}px`);
      for (const line of lineRefs.current) {
        if (!line) continue;
        const rect = line.getBoundingClientRect();
        // Hidden rules have no box; keep them dark
        const glow =
          rect.height === 0
            ? 0
            : // Squared, so the glow falls off softly rather than linearly
              Math.max(0, 1 - Math.abs(x - rect.left) / REACH) ** 2;
        line.style.setProperty("--glow", glow.toFixed(3));
      }
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    };
    const onLeave = (e: MouseEvent) => {
      if (e.relatedTarget) return;
      for (const line of lineRefs.current)
        line?.style.setProperty("--glow", "0");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseout", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseout", onLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      // Its own transition layer, so the rules redraw instead of sliding
      className="vt-gridlines pointer-events-none fixed inset-0 flex justify-center"
      ref={rootRef}
    >
      <div className="relative h-full w-full max-w-[980px] px-5">
        <div className="relative h-full">
          {lines.map((position, i) => (
            <span
              // Barely there (18%), so the rules never fight the text. The lit
              // stretch follows --my (set above) and fades with --glow.
              className={cn(
                "absolute inset-y-0 -ml-[0.5px] w-px bg-separator/18",
                "before:absolute before:top-[calc(var(--my,-999px)_-_12rem)] before:left-0 before:h-96 before:w-px before:bg-linear-to-b before:from-transparent before:via-(--grid-light) before:to-transparent before:opacity-[var(--glow,0)] before:transition-[top,opacity] before:duration-900 before:ease-forge",
                position
              )}
              key={position}
              ref={(el) => {
                lineRefs.current[i] = el;
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

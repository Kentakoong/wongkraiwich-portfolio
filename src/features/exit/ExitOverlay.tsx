import { useEffect, useLayoutEffect, useRef } from "react";

import { paletteFor } from "./destinations";
import { cancelExit, useExit } from "./exit";
import { skeletons } from "./Skeletons";

/** How long the outline shows before the site starts loading in its place */
const handOff = 700;

/**
 * The transition out to another site. A panel in that site's colours grows
 * out of the link you pressed until it fills the screen, an outline of the
 * page you're going to rises into it, and then the site loads in this tab.
 * Until it does, the outline shimmers like the site's own loading state.
 */
export function ExitOverlay() {
  const exit = useExit();
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!exit || !el) return;
    const { from } = exit;
    const radius = Math.min(from.height / 2, 24);
    el.animate(
      {
        clipPath: [
          `inset(${from.top}px ${innerWidth - from.right}px ${innerHeight - from.bottom}px ${from.left}px round ${radius}px)`,
          "inset(0 round 0)",
        ],
      },
      { duration: 560, easing: "cubic-bezier(0.32, 0.72, 0, 1)", fill: "both" }
    );
    const timer = setTimeout(() => location.assign(exit.url), handOff);
    return () => clearTimeout(timer);
  }, [exit]);

  // Back from the site can restore this page from the cache, overlay and all
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) cancelExit();
    };
    addEventListener("pageshow", onShow);
    return () => removeEventListener("pageshow", onShow);
  }, []);

  if (!exit) return null;
  const { site, layout } = exit.destination;
  const palette = paletteFor(
    site,
    document.documentElement.classList.contains("dark")
  );
  const Skeleton = skeletons[layout];

  return (
    <div
      className="fixed inset-0 z-[100] overflow-hidden bg-(--exit-bg) text-(--exit-bone)"
      ref={ref}
      style={
        {
          "--exit-bg": palette.bg,
          "--exit-surface": palette.surface,
          "--exit-border": palette.border,
          "--exit-bone": palette.bone,
          "--exit-shine": palette.shine,
          "--exit-accent": palette.accent,
        } as React.CSSProperties
      }
    >
      <output className="sr-only">Opening {site}</output>
      <div aria-hidden="true">
        <Skeleton />
      </div>
    </div>
  );
}

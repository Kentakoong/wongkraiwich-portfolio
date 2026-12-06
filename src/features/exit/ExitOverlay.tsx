import { useEffect, useLayoutEffect, useRef } from "react";

import { cancelExit, useExit } from "./exit";
import { skeletons } from "./Skeletons";

/**
 * The transition out to another site. A panel in this site's colours grows
 * out of the link you pressed until it fills the screen, and an outline of
 * the page you're going to rises into it, shimmering like a loading state.
 *
 * The site starts loading at the click, not after the animation: the browser
 * keeps this page (and the animation) on screen until the next one is ready,
 * so the transition never adds to the wait. A fast site cuts it short.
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
    location.assign(exit.url);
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
  const Skeleton = skeletons[layout];

  return (
    <div
      // Drawn in the site's own theme tokens (styles.css), light or dark
      className="exit-overlay fixed inset-0 z-[100] overflow-hidden bg-(--exit-bg)"
      ref={ref}
    >
      <output className="sr-only">Opening {site}</output>
      <div aria-hidden="true">
        <Skeleton />
      </div>
    </div>
  );
}

import {
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { cn } from "@/lib/utils";

import {
  createDisplacementMap,
  supportsBackdropSvgFilter,
} from "./displacement";
import { useDarkBackdrop } from "./useDarkBackdrop";
import { type SlideHandler, useGlassTouch } from "./useGlassTouch";

/** Browser support never changes while the page is open */
const noSubscribe = () => () => {};

/** Moves the highlight to follow a mouse (not touch or pen) */
function onPointerMove(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== "mouse") return;
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--gx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--gy", `${e.clientY - rect.top}px`);
}

interface LiquidGlassProps {
  children?: ReactNode;
  /** Size and position of the glass. */
  className?: string;
  /** Layout of what sits on the glass. */
  contentClassName?: string;
  style?: CSSProperties;
  /** Corner radius in px. Anything over half the height is a capsule. */
  radius?: number;
  /** Width in px of the rim that bends light. */
  bezel?: number;
  /** How far (px) the rim pulls the backdrop. */
  refraction?: number;
  /** Reacts to touch: lifts and glows when pressed, stretches when pulled past its edge. */
  interactive?: boolean;
  /** A press moving across the glass (needs `interactive`). */
  onSlide?: SlideHandler;
  /** That press lifting. */
  onSlideEnd?: SlideHandler;
  /** Switches to light text over dark content behind it. */
  adaptive?: boolean;
}

/**
 * Liquid glass in the spirit of Apple's material: frosted in the middle,
 * lensing at the rim, lit along its edge.
 *
 * 1. Lens. In Chromium an SVG displacement map bends the backdrop inside the
 *    rim. Other engines get a frosted blur instead. (Splitting the colour
 *    channels for a prism fringe tinted the rim magenta, so it stays neutral.)
 * 2. Enough blur and tint that big text behind it turns into a soft wash
 *    instead of fighting the text on the glass.
 * 3. Specular rim: a 1px gradient edge, brightest where the light lands
 *    (top left) and catching again bottom right, plus a soft inner glow.
 * 4. A diffuse shadow, and a highlight that follows the pointer.
 * 5. Optionally adaptive: over dark content it turns dark, with light text.
 * 6. Optionally interactive, like Apple's `.interactive()` glass: pressed it
 *    lifts and glows under the finger, pulled it stretches toward it, and it
 *    bounces back on release. It never leaves its place.
 */
export function LiquidGlass({
  children,
  className,
  contentClassName,
  style,
  radius = 999,
  bezel = 14,
  refraction = 30,
  interactive = false,
  onSlide,
  onSlideEnd,
  adaptive = false,
}: LiquidGlassProps) {
  const ref = useRef<HTMLDivElement>(null);
  useGlassTouch(ref, interactive, onSlide, onSlideEnd);
  const overDark = useDarkBackdrop(ref, adaptive);
  const filterId = `lg${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  // False on the server and during hydration, then the real answer
  const svgFilter = useSyncExternalStore(
    noSubscribe,
    supportsBackdropSvgFilter,
    () => false
  );
  const [map, setMap] = useState<{ url: string; w: number; h: number }>();

  // The map depends on the exact size, so rebuild it when that changes
  useEffect(() => {
    const el = ref.current;
    if (!svgFilter || !el) return;
    let frame = 0;
    const build = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (!w || !h) return;
      const url = createDisplacementMap(w, h, radius, bezel);
      if (url) setMap({ url, w, h });
    };
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(build);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [svgFilter, radius, bezel]);

  const lens =
    svgFilter && map
      ? `blur(10px) url(#${filterId}) saturate(1.6) brightness(var(--glass-brightness))`
      : "blur(20px) saturate(1.8) brightness(var(--glass-brightness))";

  return (
    <div
      className={cn(
        "group/glass relative",
        // Touch would scroll the page instead of pulling the glass
        interactive && "touch-none select-none",
        // Dark tokens for the glass and what sits on it. The text colour is
        // set here too, since an inherited one keeps the page's value.
        overDark && "dark",
        adaptive && "text-foreground transition-colors duration-150",
        className
      )}
      onPointerMove={onPointerMove}
      ref={ref}
      style={{ borderRadius: radius, ...style }}
    >
      {svgFilter && map && (
        <svg aria-hidden="true" className="absolute size-0" focusable="false">
          <filter
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
            height={map.h}
            id={filterId}
            width={map.w}
            x="0"
            y="0"
          >
            <feImage
              height={map.h}
              href={map.url}
              preserveAspectRatio="none"
              result="map"
              width={map.w}
              x="0"
              y="0"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={refraction}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
      )}

      {/* Lens, tint and drop shadow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-(--glass-tint) shadow-[0_8px_28px_var(--glass-shadow),0_1px_3px_var(--glass-shadow)] transition-[background-color,box-shadow] duration-150"
        // The lens points at this instance's SVG filter id, so it stays inline
        style={{ backdropFilter: lens, WebkitBackdropFilter: lens }}
      />
      {/* Inner glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_14px_var(--glass-glow),inset_0_1px_1px_var(--glass-rim-lo)]"
      />
      {/* Specular rim: a 1px gradient ring cut out with a mask */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] glass-rim"
      />
      {/* Light that follows the pointer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-radial-[90px_circle_at_var(--gx,50%)_var(--gy,0%)] from-(--glass-glare) to-transparent to-70% opacity-0 transition-opacity duration-500 group-hover/glass:opacity-100"
      />
      {/* Glow under the finger while pressed (set by useGlassTouch) */}
      {interactive && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-radial-[160px_circle_at_var(--glass-tx,50%)_var(--glass-ty,50%)] from-(--glass-glare) to-transparent to-70% opacity-[var(--glass-press,0)]"
        />
      )}
      <div className={cn("relative", contentClassName)}>{children}</div>
    </div>
  );
}

import {
  type CSSProperties,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import {
  createDisplacementMap,
  supportsBackdropSvgFilter,
} from "@/components/glass/displacement";
import { rubberBand, step } from "@/components/glass/springs";
import { cn } from "@/lib/utils";

/** Movement (px) before a press becomes a drag of the thumb */
const threshold = 4;
/** Travel to a new option: a little loose, so it jiggles as it lands */
const travel = { stiffness: 520, damping: 26 };
/** Under a finger: close behind it */
const held = { stiffness: 1400, damping: 60 };
/** Drawing in under the lens when pressed, with a little overshoot */
const squeeze = { stiffness: 260, damping: 19 };
/** How far it can be pulled past either end, in options */
const overpull = 0.35;
/** Stretch per option/s of speed, and the most it stretches */
const stretchPerSpeed = 0.06;
const maxStretch = 0.35;

/** How far (px) the lens reaches past the thumb, each side, when pressed */
const lensX = 10;
/** How strongly the lens's rim bends what's under it */
const refraction = 12;

/** Browser support never changes while the page is open */
const noSubscribe = () => () => {};

/** Swallows the click that ends a drag */
const eatClick = (click: MouseEvent) => {
  click.preventDefault();
  click.stopPropagation();
};

interface SegmentedControlProps<T extends string> {
  label: string;
  options: ReadonlyArray<{ id: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
  /** The option that reads as switched on: selected, the thumb turns green */
  on?: T;
}

/**
 * A segmented control in the spirit of iOS: the selected option sits on a
 * thumb that springs to whichever you pick, stretching as it travels and
 * jiggling as it lands. On the "on" option it turns green, like a switch.
 * Press it and it lifts into a clear lens; drag it and it follows your finger (resisting past the ends), then settles on the
 * nearest option when you let go.
 *
 * Options are equal widths, so the thumb's position is just "which option",
 * in its own widths: right in the server HTML, before any measuring.
 */
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
  on,
}: SegmentedControlProps<T>) {
  const trackRef = useRef<HTMLFieldSetElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const lensRef = useRef<HTMLSpanElement>(null);
  const [pressed, setPressed] = useState(false);
  const switchedOn = on !== undefined && value === on;
  const filterId = `seg${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  // False on the server and during hydration, then the real answer
  const svgFilter = useSyncExternalStore(
    noSubscribe,
    supportsBackdropSvgFilter,
    () => false
  );
  const [map, setMap] = useState<{ url: string; w: number; h: number }>();
  const index = Math.max(
    0,
    options.findIndex((o) => o.id === value)
  );
  const count = options.length;

  // The thumb's motion lives outside React: position (in options), speed,
  // and the drag in progress
  const motion = useRef({
    pos: index,
    vel: 0,
    target: index,
    /** 0 at rest, 1 pressed: draws the thumb in under the lens */
    press: 0,
    pressVel: 0,
    pointer: null as number | null,
    dragging: false,
    startX: 0,
    frame: 0,
    last: 0,
  });
  // Starts the thumb's animation; set once the effect below is running
  const animateRef = useRef<() => void>(undefined);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });

  useEffect(() => {
    const track = trackRef.current;
    const thumb = thumbRef.current;
    const lens = lensRef.current;
    if (!track || !thumb || !lens) return;
    const m = motion.current;
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

    const render = () => {
      const stretch = Math.min(Math.abs(m.vel) * stretchPerSpeed, maxStretch);
      const scale = `scale(${1 + stretch}, ${1 - stretch * 0.35})`;
      // In one transform with the slide, so the squeeze can't scale the
      // slide's distance and pull the thumb off centre under the lens
      thumb.style.transform =
        `translateX(${m.pos * 100}%) ${scale} ` +
        `scale(${1 - 0.2 * m.press}, ${1 - 0.34 * m.press})`;
      // The lens moves by "left", not a transform: a translated backdrop
      // filter samples its refraction map from the wrong place in Chromium
      // Rigid glass: it slides with the thumb but doesn't stretch or grow
      lens.style.left = `${2 - lensX + m.pos * thumb.offsetWidth}px`;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - m.last) / 1000, 1 / 30);
      m.last = now;
      [m.pos, m.vel] = step(
        m.pos,
        m.vel,
        m.target,
        m.dragging ? held : travel,
        dt
      );
      [m.press, m.pressVel] = step(
        m.press,
        m.pressVel,
        m.pointer === null ? 0 : 1,
        squeeze,
        dt
      );
      render();
      const settled =
        m.pointer === null &&
        Math.abs(m.pos - m.target) < 0.001 &&
        Math.abs(m.vel) < 0.01 &&
        Math.abs(m.press) < 0.001 &&
        Math.abs(m.pressVel) < 0.01;
      if (settled) {
        m.pos = m.target;
        m.vel = 0;
        m.press = 0;
        m.pressVel = 0;
        render();
        m.frame = 0;
        return;
      }
      m.frame = requestAnimationFrame(tick);
    };

    const animate = () => {
      if (reduceMotion.matches) {
        m.pos = m.target;
        m.vel = 0;
        render();
        return;
      }
      if (m.frame) return;
      m.last = performance.now();
      m.frame = requestAnimationFrame(tick);
    };
    animateRef.current = animate;

    /** Where a finger at `x` would put the thumb's centre, in options */
    const positionAt = (x: number) => {
      const rect = track.getBoundingClientRect();
      // The track has 2px of padding each side
      const option = (rect.width - 4) / count;
      return (x - rect.left - 2) / option - 0.5;
    };

    const onDown = (e: PointerEvent) => {
      if (m.pointer !== null || e.button !== 0) return;
      m.pointer = e.pointerId;
      m.dragging = false;
      m.startX = e.clientX;
      setPressed(true);
      animate();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== m.pointer) return;
      if (!m.dragging) {
        if (Math.abs(e.clientX - m.startX) < threshold) return;
        m.dragging = true;
        track.setPointerCapture(e.pointerId);
      }
      const raw = positionAt(e.clientX);
      const last = count - 1;
      // Past either end it resists, like the glass pulled past its edge
      m.target =
        raw < 0
          ? rubberBand(raw, overpull)
          : raw > last
            ? last + rubberBand(raw - last, overpull)
            : raw;
      animate();
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== m.pointer) return;
      m.pointer = null;
      setPressed(false);
      if (m.dragging) {
        m.dragging = false;
        const nearest = Math.round(Math.min(count - 1, Math.max(0, m.target)));
        m.target = nearest;
        const option = options[nearest];
        if (option) onChangeRef.current(option.id);
        // The click that ends a drag is not a tap on an option
        track.addEventListener("click", eatClick, {
          capture: true,
          once: true,
        });
        setTimeout(() => track.removeEventListener("click", eatClick, true), 0);
      }
      animate();
    };

    track.addEventListener("pointerdown", onDown);
    track.addEventListener("pointermove", onMove);
    track.addEventListener("pointerup", onUp);
    track.addEventListener("pointercancel", onUp);
    return () => {
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("pointerup", onUp);
      track.removeEventListener("pointercancel", onUp);
      cancelAnimationFrame(m.frame);
      m.frame = 0;
    };
  }, [count, options]);

  // The lens's refraction map depends on its exact size
  useEffect(() => {
    const lens = lensRef.current;
    if (!svgFilter || !lens) return;
    const observer = new ResizeObserver(() => {
      const w = lens.offsetWidth;
      const h = lens.offsetHeight;
      const url = w && h ? createDisplacementMap(w, h, h / 2, h * 0.3) : null;
      if (url) setMap({ url, w, h });
    });
    observer.observe(lens);
    return () => observer.disconnect();
  }, [svgFilter]);

  // Clear glass: what's under it, bent at the rim and a touch brighter
  const lensFilter =
    svgFilter && map
      ? `url(#${filterId}) saturate(1.5) brightness(1.03)`
      : "blur(0.5px) saturate(1.6) brightness(1.03)";

  // A new selection (click, keyboard or drag) sends the thumb there
  useEffect(() => {
    const m = motion.current;
    if (m.dragging) return;
    m.target = index;
    animateRef.current?.();
  }, [index]);

  return (
    <fieldset
      aria-label={label}
      className="relative grid w-fit touch-pan-y rounded-full bg-surface p-0.5 select-none"
      ref={trackRef}
      style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-0.5 bottom-0.5 left-0.5 rounded-full shadow-[0_1px_3px_rgb(0_0_0/0.12)] transition-[background-color] duration-300",
          switchedOn ? "bg-toggle-on" : "bg-surface-raised dark:bg-secondary"
        )}
        ref={thumbRef}
        style={
          {
            width: `calc((100% - 0.25rem) / ${count})`,
            transform: `translateX(${index * 100}%)`,
          } as CSSProperties
        }
      />
      {options.map(({ id, label: text }) => (
        <button
          aria-pressed={value === id}
          className={cn(
            "relative min-h-9 min-w-20 rounded-full px-4 text-callout transition-colors duration-300",
            value === id
              ? switchedOn
                ? "text-white"
                : "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
          key={id}
          onClick={() => onChange(id)}
          type="button"
        >
          {text}
        </button>
      ))}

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
      {/* Pressed, the thumb lifts into a clear lens over the labels: larger
          than the track, bending the colour and text under its rim */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-[5px] -bottom-[5px] rounded-full transition-opacity",
          // Eases in as the thumb draws in, and lingers a moment on release
          pressed
            ? "opacity-100 duration-300 ease-out"
            : "opacity-0 duration-400 ease-in-out"
        )}
        ref={lensRef}
        style={
          {
            width: `calc((100% - 0.25rem) / ${count} + ${lensX * 2}px)`,
            left: `calc(${2 - lensX}px + ${index} * (100% - 0.25rem) / ${count})`,
            backdropFilter: lensFilter,
            WebkitBackdropFilter: lensFilter,
          } as CSSProperties
        }
      >
        {/* Specular rim, lit from the top left and catching bottom right */}
        <span className="absolute inset-0 rounded-full bg-white/[0.03] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.95),inset_0_0_4px_1px_rgb(255_255_255/0.45),inset_3px_3px_2px_-2px_rgb(255_255_255/1),inset_-3px_-3px_2px_-2px_rgb(255_255_255/0.85),0_6px_18px_rgb(0_0_0/0.14),0_1px_3px_rgb(0_0_0/0.08)] dark:bg-white/[0.04] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.55),inset_0_0_5px_2px_rgb(255_255_255/0.18),inset_3px_3px_2px_-2px_rgb(255_255_255/0.7),inset_-3px_-3px_2px_-2px_rgb(255_255_255/0.45),0_6px_18px_rgb(0_0_0/0.5)]" />
      </span>
    </fieldset>
  );
}

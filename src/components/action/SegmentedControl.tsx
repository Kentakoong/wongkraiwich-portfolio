import { type CSSProperties, useEffect, useRef, useState } from "react";

import { rubberBand, step } from "@/components/glass/springs";
import { cn } from "@/lib/utils";

/** Movement (px) before a press becomes a drag of the thumb */
const threshold = 4;
/** Travel to a new option: a little loose, so it jiggles as it lands */
const travel = { stiffness: 520, damping: 26 };
/** Under a finger: close behind it */
const held = { stiffness: 1400, damping: 60 };
/** How far it can be pulled past either end, in options */
const overpull = 0.35;
/** Stretch per option/s of speed, and the most it stretches */
const stretchPerSpeed = 0.06;
const maxStretch = 0.35;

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
}

/**
 * A segmented control in the spirit of iOS: the selected option sits on a
 * thumb that springs to whichever you pick, stretching as it travels and
 * jiggling as it lands. It's green, like a switch that's on. Press it and it
 * lifts into clear glass over the green; drag it and it follows
 * your finger (resisting past the ends), then settles on the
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
}: SegmentedControlProps<T>) {
  const trackRef = useRef<HTMLFieldSetElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const [pressed, setPressed] = useState(false);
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
    if (!track || !thumb) return;
    const m = motion.current;
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

    const render = () => {
      const stretch = Math.min(Math.abs(m.vel) * stretchPerSpeed, maxStretch);
      const lift = m.pointer === null ? 1 : 1.06;
      thumb.style.transform =
        `translateX(${m.pos * 100}%) ` +
        `scale(${(1 + stretch) * lift}, ${(1 - stretch * 0.35) * lift})`;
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
      render();
      const settled =
        m.pointer === null &&
        Math.abs(m.pos - m.target) < 0.001 &&
        Math.abs(m.vel) < 0.01;
      if (settled) {
        m.pos = m.target;
        m.vel = 0;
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
        className="absolute top-0.5 bottom-0.5 left-0.5"
        ref={thumbRef}
        style={
          {
            width: `calc((100% - 0.25rem) / ${count})`,
            transform: `translateX(${index * 100}%)`,
          } as CSSProperties
        }
      >
        {/* Switched-on green; pressed, it draws in under the lens */}
        <span
          className={cn(
            "absolute inset-0 rounded-full bg-toggle-on shadow-[0_1px_3px_rgb(0_0_0/0.16)] transition-[scale] duration-300 ease-spring",
            pressed && "scale-x-[0.82] scale-y-[0.7]"
          )}
        />
        {/* The lens: clear glass with a lit rim, only while pressed */}
        <span
          className={cn(
            "absolute inset-0 rounded-full bg-white/15 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.85),inset_0_1px_8px_rgb(255_255_255/0.6),inset_0_-2px_6px_rgb(255_255_255/0.35),0_6px_18px_rgb(0_0_0/0.16)] backdrop-blur-[1px] backdrop-saturate-150 transition-opacity duration-200 dark:bg-white/8 dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.4),inset_0_1px_8px_rgb(255_255_255/0.15),0_6px_18px_rgb(0_0_0/0.5)]",
            pressed ? "opacity-100" : "opacity-0"
          )}
        />
      </span>
      {options.map(({ id, label: text }) => (
        <button
          aria-pressed={value === id}
          className={cn(
            "relative min-h-9 min-w-20 rounded-full px-4 text-callout transition-colors duration-200",
            value === id
              ? "text-white"
              : "text-muted-foreground hover:text-foreground"
          )}
          key={id}
          onClick={() => onChange(id)}
          type="button"
        >
          {text}
        </button>
      ))}
    </fieldset>
  );
}

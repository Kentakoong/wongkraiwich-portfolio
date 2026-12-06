import { type RefObject, useEffect } from "react";

/** Movement (px) before a press becomes a drag, so taps still click */
const threshold = 6;
/** Spring that pulls the glass home: stiff enough to snap, loose enough to wobble */
const stiffness = 260;
const damping = 15;
/** Speed (px/s) at which the glass stretches the most */
const fullSpeed = 3000;
/** The most it stretches (px) along each axis */
const maxStretchX = 28;
const maxStretchY = 12;
/** It swells by this many px while held, like a drop under a fingertip */
const pressedGrowth = 12;

/** Swallows the click that ends a drag */
const eatClick = (click: MouseEvent) => {
  click.preventDefault();
  click.stopPropagation();
};

/**
 * Rubber band, as in iOS scroll views: the further you pull, the less it
 * gives, never moving more than `limit`.
 */
const rubberBand = (distance: number, limit: number) =>
  Math.sign(distance) *
  limit *
  (1 - 1 / ((Math.abs(distance) * 0.55) / limit + 1));

/**
 * Lets an element be pulled around like a drop of liquid. It resists the
 * further it goes, stretches the way it moves (thinning across, to keep its
 * volume), swells while held, and springs home with a wobble when let go.
 * Clicks still work: a press only becomes a drag after a few pixels, and the
 * click that ends a drag is swallowed.
 *
 * Writes the transform straight to the element each frame, so React does not
 * re-render. Does nothing for people who ask for reduced motion.
 */
export function useElasticDrag(
  ref: RefObject<HTMLElement | null>,
  enabled = true
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

    // Offset from home (px) and velocity (px/s)
    let x = 0;
    let y = 0;
    let vx = 0;
    let vy = 0;
    // 0 at rest, 1 while held
    let press = 0;
    let pressVelocity = 0;
    let width = 1;
    let height = 1;

    let pointer: number | null = null;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let frame = 0;
    let last = 0;
    let lastMove = 0;

    const render = () => {
      const ex = Math.min(Math.abs(vx) / fullSpeed, 1) * maxStretchX;
      const ey = Math.min(Math.abs(vy) / fullSpeed, 1) * maxStretchY;
      const swell = 1 + (press * pressedGrowth) / width;
      const sx = swell * (1 + (ex - ey * 0.5) / width);
      const sy = swell * (1 + (ey - ex * 0.25) / height);
      el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${sx}, ${sy})`;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;

      if (pointer === null) {
        // A damped spring back home
        vx += (-stiffness * x - damping * vx) * dt;
        vy += (-stiffness * y - damping * vy) * dt;
        x += vx * dt;
        y += vy * dt;
      } else {
        // Held still, the stretch relaxes
        const decay = Math.exp(-dt * 10);
        vx *= decay;
        vy *= decay;
      }
      const pressTarget = pointer === null ? 0 : 1;
      pressVelocity +=
        (stiffness * (pressTarget - press) - damping * pressVelocity) * dt;
      press += pressVelocity * dt;

      render();

      const settled =
        pointer === null &&
        Math.abs(x) + Math.abs(y) < 0.1 &&
        Math.hypot(vx, vy) < 1 &&
        Math.abs(press) < 0.005 &&
        Math.abs(pressVelocity) < 0.01;
      if (settled) {
        x = y = vx = vy = press = pressVelocity = 0;
        el.style.transform = "";
        el.style.willChange = "";
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame) return;
      el.style.willChange = "transform";
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const onDown = (e: PointerEvent) => {
      if (reduceMotion.matches || pointer !== null || e.button !== 0) return;
      pointer = e.pointerId;
      dragging = false;
      width = el.offsetWidth;
      height = el.offsetHeight;
      lastMove = performance.now();
      startX = e.clientX - x;
      startY = e.clientY - y;
      start();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!dragging) {
        if (Math.hypot(dx, dy) < threshold) return;
        dragging = true;
        el.setPointerCapture(e.pointerId);
      }
      const now = performance.now();
      const nx = rubberBand(dx, width * 0.25);
      const ny = rubberBand(dy, height * 1.5);
      const dt = Math.max((now - lastMove) / 1000, 1 / 240);
      lastMove = now;
      // Smoothed, so one jumpy event does not snap the shape
      vx += ((nx - x) / dt - vx) * 0.35;
      vy += ((ny - y) / dt - vy) * 0.35;
      x = nx;
      y = ny;
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      if (dragging) {
        // The click that ends a drag is not a tap on a link. It arrives in
        // the same task as pointerup, so stop listening right after.
        el.addEventListener("click", eatClick, { capture: true, once: true });
        setTimeout(() => el.removeEventListener("click", eatClick, true), 0);
        dragging = false;
      }
      start();
    };

    // Links and images would otherwise start the browser's own drag
    const onDragStart = (e: DragEvent) => e.preventDefault();

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("dragstart", onDragStart);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("dragstart", onDragStart);
      cancelAnimationFrame(frame);
      el.style.transform = "";
      el.style.willChange = "";
    };
  }, [ref, enabled]);
}

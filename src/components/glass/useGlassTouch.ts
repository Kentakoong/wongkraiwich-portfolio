import { type RefObject, useEffect } from "react";

/*
 * How Apple's interactive Liquid Glass answers a touch: it stays where it is.
 * Pressed, it lifts (grows a little) and lights up under the finger. Pulled,
 * it stretches toward the finger, anchored at the far edge and thinning
 * across, resisting more the further you go. Let go, it bounces back into
 * shape.
 */

/** Movement (px) before a press counts as a pull, so taps still click */
const threshold = 10;
/** The most the glass stretches (px) toward the finger, per axis */
const maxPullX = 18;
const maxPullY = 8;
/** How much the glass grows (px) while pressed */
const lift = 8;
/** Follows the finger closely, like gel */
const holdSpring = { stiffness: 900, damping: 48 };
/** Bounces back with a wobble on release */
const releaseSpring = { stiffness: 320, damping: 13 };

/** Swallows the click that ends a pull */
const eatClick = (click: MouseEvent) => {
  click.preventDefault();
  click.stopPropagation();
};

/**
 * Rubber band, as in iOS scroll views: the further you pull, the less it
 * gives, never more than `limit`.
 */
const rubberBand = (distance: number, limit: number) =>
  Math.sign(distance) *
  limit *
  (1 - 1 / ((Math.abs(distance) * 0.55) / limit + 1));

/** One step of a damped spring toward `target`; returns [value, velocity] */
const step = (
  value: number,
  velocity: number,
  target: number,
  spring: { stiffness: number; damping: number },
  dt: number
) => {
  const v =
    velocity +
    (spring.stiffness * (target - value) - spring.damping * velocity) * dt;
  return [value + v * dt, v] as const;
};

/**
 * Makes an element respond to touch like interactive Liquid Glass. Writes its
 * transform, plus `--glass-press` (0 to 1) and `--glass-tx`/`--glass-ty` (the
 * touch point) for the glow, each frame without re-rendering React. Does
 * nothing for people who ask for reduced motion.
 */
export function useGlassTouch(
  ref: RefObject<HTMLElement | null>,
  enabled = true
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

    // Stretch toward the finger (px), and how pressed it is (0 to 1)
    let pullX = 0;
    let pullY = 0;
    let pullVX = 0;
    let pullVY = 0;
    let press = 0;
    let pressV = 0;
    let targetX = 0;
    let targetY = 0;
    let width = 1;
    let height = 1;

    let pointer: number | null = null;
    let pulling = false;
    let startX = 0;
    let startY = 0;
    let frame = 0;
    let last = 0;

    const render = () => {
      const ax = Math.abs(pullX);
      const ay = Math.abs(pullY);
      const grow = press * lift;
      // Longer toward the finger, thinner across, so it keeps its volume
      const sx = (width + grow + ax - ay * 0.5) / width;
      const sy = (height + grow * 0.5 + ay - ax * 0.15) / height;
      // Shifting by half the stretch keeps the far edge still
      el.style.transform = `translate3d(${pullX / 2}px, ${pullY / 2}px, 0) scale(${sx}, ${sy})`;
      el.style.setProperty("--glass-press", press.toFixed(3));
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const held = pointer !== null;
      const spring = held ? holdSpring : releaseSpring;
      [pullX, pullVX] = step(pullX, pullVX, held ? targetX : 0, spring, dt);
      [pullY, pullVY] = step(pullY, pullVY, held ? targetY : 0, spring, dt);
      [press, pressV] = step(press, pressV, held ? 1 : 0, releaseSpring, dt);
      render();

      const settled =
        !held &&
        Math.abs(pullX) + Math.abs(pullY) + Math.abs(press) < 0.01 &&
        Math.abs(pullVX) + Math.abs(pullVY) + Math.abs(pressV) < 0.05;
      if (settled) {
        pullX = pullY = pullVX = pullVY = press = pressV = 0;
        el.style.transform = "";
        el.style.willChange = "";
        el.style.setProperty("--glass-press", "0");
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const animate = () => {
      if (frame) return;
      el.style.willChange = "transform";
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const light = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--glass-tx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--glass-ty", `${e.clientY - rect.top}px`);
    };

    const onDown = (e: PointerEvent) => {
      if (reduceMotion.matches || pointer !== null || e.button !== 0) return;
      pointer = e.pointerId;
      pulling = false;
      targetX = targetY = 0;
      width = el.offsetWidth;
      height = el.offsetHeight;
      startX = e.clientX;
      startY = e.clientY;
      light(e);
      animate();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!pulling) {
        if (Math.hypot(dx, dy) < threshold) return;
        pulling = true;
        el.setPointerCapture(e.pointerId);
      }
      targetX = rubberBand(dx, maxPullX);
      targetY = rubberBand(dy, maxPullY);
      light(e);
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      if (pulling) {
        // A pull is not a tap on a link. The click arrives in the same task
        // as pointerup, so stop listening right after.
        el.addEventListener("click", eatClick, { capture: true, once: true });
        setTimeout(() => el.removeEventListener("click", eatClick, true), 0);
        pulling = false;
      }
      animate();
    };

    // Links would otherwise start the browser's own drag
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

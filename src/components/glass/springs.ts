/* Small physics helpers shared by the liquid glass interactions */

/**
 * Rubber band, as in iOS scroll views: the further you pull, the less it
 * gives, never more than `max`.
 */
export const rubberBand = (distance: number, max: number) =>
  Math.sign(distance) * max * (1 - 1 / ((Math.abs(distance) * 0.55) / max + 1));

/** Longest physics step (s): stiff springs blow up over longer ones */
const maxStep = 1 / 240;

/**
 * Advances a damped spring toward `target` by `dt` seconds; returns
 * [value, velocity]. Slow frames are split into short steps, so even a stiff
 * spring stays stable at 30fps.
 */
export const step = (
  value: number,
  velocity: number,
  target: number,
  spring: { stiffness: number; damping: number },
  dt: number
) => {
  let x = value;
  let v = velocity;
  const steps = Math.max(1, Math.ceil(dt / maxStep));
  const h = dt / steps;
  for (let i = 0; i < steps; i++) {
    v += (spring.stiffness * (target - x) - spring.damping * v) * h;
    x += v * h;
  }
  return [x, v] as const;
};

import { type RefObject, useEffect, useState } from "react";

/** Where along the glass to look at what's behind it (fractions of width) */
const samples = [0.1, 0.3, 0.5, 0.7, 0.9];

/** An sRGB channel (0 to 255) in linear light */
const channel = (c: number) => {
  const s = c / 255;
  return s <= 0.039_28 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

/** Relative luminance (0 to 1) of an rgb()/rgba() colour, or null if see-through */
function luminance(color: string) {
  const [r = 0, g = 0, b = 0, a = 1] = (color.match(/[\d.]+/g) ?? []).map(
    Number
  );
  if (a < 0.5) return null;
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** Whether the first opaque background behind a point is dark */
function darkAt(x: number, y: number, glass: Element) {
  const behind = document
    .elementsFromPoint(x, y)
    .find((el) => !glass.contains(el));
  for (let el = behind ?? null; el; el = el.parentElement) {
    const l = luminance(getComputedStyle(el).backgroundColor);
    if (l !== null) return l < 0.2;
  }
  return false;
}

/**
 * Whether most of what's behind an element is dark, so glass over it can
 * switch to light text the way Apple's material adapts to its backdrop.
 * Checked as the page scrolls or resizes. Only light pages need it: on a dark
 * page the glass is already light on dark.
 */
export function useDarkBackdrop(
  ref: RefObject<HTMLElement | null>,
  enabled = true
) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const root = document.documentElement;
    let frame = 0;

    const check = () => {
      frame = 0;
      if (root.classList.contains("dark")) {
        setDark(false);
        return;
      }
      const rect = el.getBoundingClientRect();
      const y = rect.top + rect.height / 2;
      const votes = samples.filter((f) =>
        darkAt(rect.left + rect.width * f, y, el)
      ).length;
      setDark(votes > samples.length / 2);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    check();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    // The theme switch changes the class on <html>
    const themeObserver = new MutationObserver(schedule);
    themeObserver.observe(root, { attributeFilter: ["class"] });
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      themeObserver.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref, enabled]);

  return dark;
}

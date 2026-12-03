"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

// three.js is only fetched on the client, after first paint
const WaveCanvas = dynamic(
  () => import("./WaveCanvas").then((m) => m.WaveCanvas),
  { ssr: false }
);

interface BgState {
  color: string;
  opacity: number;
  compact: boolean;
}

export function ThreeBackground() {
  const { resolvedTheme } = useTheme();
  const [state, setState] = useState<BgState | null>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-read CSS vars when the theme flips
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      setState(null);
      return;
    }
    const raf = requestAnimationFrame(() => {
      const css = getComputedStyle(document.documentElement);
      setState({
        color: css.getPropertyValue("--particle-color").trim() || "#2f5fb8",
        opacity: Number(css.getPropertyValue("--particle-opacity")) || 0.4,
        compact:
          window.innerWidth < 768 ||
          window.matchMedia("(pointer: coarse)").matches,
      });
    });
    const onChange = () => !reduce.matches || setState(null);
    reduce.addEventListener("change", onChange);
    return () => {
      cancelAnimationFrame(raf);
      reduce.removeEventListener("change", onChange);
    };
  }, [resolvedTheme]);

  if (!state) return null;
  return <WaveCanvas {...state} />;
}

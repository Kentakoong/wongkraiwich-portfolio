"use client";

import type { MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

/**
 * Light / dark toggle. The new theme spreads out from the button in a circle
 * (View Transitions, where supported) while the sun and moon swap with a spin.
 * Without View Transitions, or with reduced motion, it switches instantly.
 */
export default function ThemeSwitcher() {
  const { systemTheme, theme, setTheme } = useTheme();

  const current = (theme === "system" ? systemTheme : theme) ?? "light";
  const next = current === "dark" ? "light" : "dark";

  const apply = () => {
    // Flip the class now so the transition snapshots the new theme;
    // next-themes applies the same class again after its state updates.
    const root = document.documentElement;
    root.classList.remove(current);
    root.classList.add(next);
    root.style.colorScheme = next;
    setTheme(next);
  };

  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!document.startViewTransition || reduce) {
      apply();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(apply);
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 700,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  const icon =
    "absolute size-4 transition-[transform,opacity] duration-500 ease-spring";

  return (
    <button
      aria-label={`Switch to ${next} mode`}
      className="relative flex size-11 items-center justify-center rounded-full text-muted-foreground transition-[color,transform] duration-300 ease-spring before:absolute before:inset-1.5 before:rounded-full before:transition-colors before:duration-300 hover:text-foreground hover:before:bg-black/[0.05] active:scale-90 dark:hover:before:bg-white/10"
      onClick={onClick}
      type="button"
    >
      <Sun
        aria-hidden="true"
        className={cn(
          icon,
          current === "dark"
            ? "rotate-0 scale-100 opacity-100"
            : "-rotate-90 scale-0 opacity-0"
        )}
        strokeWidth={1.75}
      />
      <Moon
        aria-hidden="true"
        className={cn(
          icon,
          current === "dark"
            ? "rotate-90 scale-0 opacity-0"
            : "rotate-0 scale-100 opacity-100"
        )}
        strokeWidth={1.75}
      />
    </button>
  );
}

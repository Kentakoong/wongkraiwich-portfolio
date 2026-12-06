import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { type MouseEvent, useEffect } from "react";

import { cn } from "@/lib/utils";

/** Browser toolbar colours, matching the page background */
const toolbar = { light: "#ffffff", dark: "#000000" } as const;

/**
 * Turns off CSS transitions until the returned function runs, so the new
 * theme is captured with its final colours instead of fading in under the
 * reveal. The sun and moon keep theirs.
 */
function freezeTransitions() {
  const style = document.createElement("style");
  style.textContent =
    "*:not([data-theme-icon]),*::before,*::after{transition:none!important}";
  document.head.append(style);
  return () => style.remove();
}

/**
 * Light / dark toggle. The new theme spreads out from the button in a circle
 * (View Transitions, where supported) while the sun and moon swap with a spin.
 * Without View Transitions, or with reduced motion, it switches instantly.
 */
export function ThemeSwitcher() {
  const { systemTheme, theme, setTheme } = useTheme();

  const current = (theme === "system" ? systemTheme : theme) ?? "light";
  const next = current === "dark" ? "light" : "dark";

  // The theme-color tags follow the system setting; follow the chosen theme
  useEffect(() => {
    for (const meta of document.querySelectorAll<HTMLMetaElement>(
      'meta[name="theme-color"]'
    )) {
      meta.content = toolbar[current === "dark" ? "dark" : "light"];
    }
  }, [current]);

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
    const unfreeze = freezeTransitions();
    if (!document.startViewTransition || reduce) {
      apply();
      requestAnimationFrame(unfreeze);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    // Marks this transition as the theme reveal, not a page slide (styles.css)
    const root = document.documentElement;
    root.classList.add("theme-switching");
    const transition = document.startViewTransition(apply);
    transition.finished.finally(() => root.classList.remove("theme-switching"));
    // Transitions only start on a style change, so by now none will run
    transition.ready.finally(unfreeze);
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          // Eased at both ends: the circle's area grows with the square of
          // its radius, so a fast start reads as a jump and a long tail drags
          duration: 650,
          easing: "cubic-bezier(0.45, 0, 0.2, 1)",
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
      className="relative flex size-9 items-center justify-center rounded-full text-muted-foreground transition-[color,transform] duration-[150ms,300ms] ease-spring before:absolute before:inset-1.5 before:rounded-full before:transition-colors before:duration-300 hover:text-foreground hover:before:bg-black/[0.05] active:scale-90 sm:size-11 dark:hover:before:bg-white/10"
      onClick={onClick}
      type="button"
    >
      <Sun
        aria-hidden="true"
        data-theme-icon
        className={cn(
          icon,
          current === "dark"
            ? "scale-100 rotate-0 opacity-100"
            : "scale-0 -rotate-90 opacity-0"
        )}
        strokeWidth={1.75}
      />
      <Moon
        aria-hidden="true"
        data-theme-icon
        className={cn(
          icon,
          current === "dark"
            ? "scale-0 rotate-90 opacity-0"
            : "scale-100 rotate-0 opacity-100"
        )}
        strokeWidth={1.75}
      />
    </button>
  );
}

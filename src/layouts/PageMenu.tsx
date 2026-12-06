import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode, RefObject } from "react";

import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { cn } from "@/lib/utils";

const menuId = "page-menu";

interface ToggleProps {
  children: ReactNode;
  open: boolean;
  onToggle: () => void;
  ref: RefObject<HTMLButtonElement | null>;
}

/** On phones the whole wordmark, with a chevron, opens the page menu */
export const PageMenuToggle = ({
  children,
  open,
  onToggle,
  ref,
}: ToggleProps) => (
  <button
    aria-controls={menuId}
    aria-expanded={open}
    aria-label="wongk. menu"
    className="flex min-h-11 items-center gap-1 font-heading text-body font-semibold whitespace-nowrap transition-[scale] duration-300 ease-spring active:scale-95 sm:hidden"
    onClick={onToggle}
    ref={ref}
    type="button"
  >
    {children}
    <ChevronDown
      aria-hidden="true"
      className={cn(
        "size-4 text-foreground transition-transform duration-500 ease-spring",
        open && "rotate-180"
      )}
      strokeWidth={2.5}
    />
  </button>
);

interface MenuProps {
  links: ReadonlyArray<{ to: string; label: string }>;
  isCurrent: (to: string) => boolean;
  open: boolean;
  onClose: () => void;
  toggleRef: RefObject<HTMLButtonElement | null>;
}

/**
 * On phones the bar keeps the social icons in reach and the pages, Home
 * included, drop down from the wordmark: a small glass card just under the
 * bar's left end.
 */
export const PageMenu = ({
  links,
  isCurrent,
  open,
  onClose,
  toggleRef,
}: MenuProps) => {
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    // Opening moves focus in, so keyboard users land on the first page
    panelRef.current?.querySelector("a")?.focus();

    const inside = (target: EventTarget | null) =>
      target instanceof Node &&
      (panelRef.current?.contains(target) ||
        toggleRef.current?.contains(target));

    const onPointerDown = (e: PointerEvent) => {
      if (!inside(e.target)) onClose();
    };
    /**
     * The card sits after the whole bar in the DOM (outside its glass), so
     * plain Tab order would skip the bar's icons. Keep it as if the card
     * were right after the wordmark: Tab past the last page goes on to the
     * next control in the bar, Shift+Tab before the first goes back to the
     * wordmark.
     */
    const tabOut = (e: KeyboardEvent) => {
      const items = [...(panelRef.current?.querySelectorAll("a") ?? [])];
      const toggle = toggleRef.current;
      if (!toggle || items.length === 0) return;
      const atEnd = e.shiftKey
        ? document.activeElement === items[0]
        : document.activeElement === items.at(-1);
      if (!atEnd) return;
      e.preventDefault();
      onClose();
      if (e.shiftKey) {
        toggle.focus();
        return;
      }
      const bar = [
        ...(toggle
          .closest("header")
          ?.querySelectorAll<HTMLElement>("a[href], button") ?? []),
      ].filter(
        (el) => el.offsetParent !== null && !panelRef.current?.contains(el)
      );
      (bar[bar.indexOf(toggle) + 1] ?? toggle).focus();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") return tabOut(e);
      if (e.key !== "Escape") return;
      onClose();
      toggleRef.current?.focus();
    };
    // Focus leaving the card any other way closes it
    const onFocusIn = (e: FocusEvent) => {
      if (!inside(e.target)) onClose();
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [open, onClose, toggleRef]);

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "pointer-events-auto absolute top-[calc(100%+0.5rem)] left-3 origin-top-left duration-300 ease-spring sm:hidden",
        // Visible at once on open, so focus can land in it; hidden only
        // once the close has played out
        open
          ? "visible translate-y-0 scale-100 opacity-100 transition-[opacity,scale,translate]"
          : "invisible -translate-y-1 scale-95 opacity-0 transition-[opacity,scale,translate,visibility]"
      )}
      id={menuId}
      inert={!open}
      ref={panelRef}
    >
      <LiquidGlass
        adaptive
        contentClassName="p-1.5"
        radius={22}
        // Text sits on this card, so it is nearly opaque: the bar's clear
        // tint let the page show through and made the labels hard to read
        style={
          {
            "--glass-tint":
              "color-mix(in srgb, var(--background) 92%, transparent)",
          } as CSSProperties
        }
      >
        <ul className="flex min-w-44 flex-col">
          {links.map(({ to, label }) => {
            const current = isCurrent(to);
            return (
              <li key={to}>
                <Link
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center rounded-2xl px-3 text-callout text-foreground transition-[background-color,scale] duration-300 ease-spring active:scale-95",
                    // The current page: a pill and a heavier weight, not
                    // colour alone (and aria-current for screen readers)
                    current
                      ? "bg-black/[0.06] font-semibold dark:bg-white/[0.12]"
                      : "hover:bg-black/[0.06] dark:hover:bg-white/10"
                  )}
                  onClick={onClose}
                  to={to}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </LiquidGlass>
    </nav>
  );
};

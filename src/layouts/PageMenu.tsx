import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";
import type { RefObject } from "react";

import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { cn } from "@/lib/utils";

const menuId = "page-menu";

interface ToggleProps {
  open: boolean;
  onToggle: () => void;
  ref: RefObject<HTMLButtonElement | null>;
}

/** The chevron beside the wordmark that opens the pages on phones */
export const PageMenuToggle = ({ open, onToggle, ref }: ToggleProps) => (
  <button
    aria-controls={menuId}
    aria-expanded={open}
    aria-label="Pages"
    className="group ml-1 flex size-11 items-center justify-center sm:hidden"
    onClick={onToggle}
    ref={ref}
    type="button"
  >
    {/* A small filled disc, so it reads as a button and not part of the mark */}
    <span
      className={cn(
        "flex size-7 items-center justify-center rounded-full text-foreground shadow-[inset_0_0_0_1px_rgb(0_0_0/0.06)] transition-[background-color,scale] duration-300 ease-spring group-active:scale-90 dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]",
        open
          ? "bg-black/[0.12] dark:bg-white/20"
          : "bg-black/[0.06] group-hover:bg-black/[0.1] dark:bg-white/10 dark:group-hover:bg-white/15"
      )}
    >
      <ChevronDown
        aria-hidden="true"
        className={cn(
          "size-4 transition-transform duration-500 ease-spring",
          open && "rotate-180"
        )}
        strokeWidth={2.5}
      />
    </span>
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
 * On phones the bar keeps the social icons in reach and the pages drop down
 * from the wordmark instead: a small glass card just under the bar's left end.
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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      onClose();
      toggleRef.current?.focus();
    };
    // Tabbing out of the card closes it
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
      <LiquidGlass adaptive contentClassName="p-1.5" radius={22}>
        <ul className="flex min-w-40 flex-col">
          {links.map(({ to, label }) => {
            const current = isCurrent(to);
            return (
              <li key={to}>
                <Link
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center rounded-2xl px-3 text-callout transition-[color,background-color,scale] duration-300 ease-spring active:scale-95",
                    current
                      ? "bg-black/[0.05] font-medium text-foreground dark:bg-white/10"
                      : "text-muted-foreground hover:bg-black/[0.05] hover:text-foreground dark:hover:bg-white/10"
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

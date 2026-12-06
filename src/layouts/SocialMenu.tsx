import { ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";
import type { RefObject } from "react";

import { ExternalLink } from "@/components/action/ExternalLink";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { socialProfiles } from "@/constants/social";
import { cn } from "@/lib/utils";

const menuId = "social-menu";

interface ToggleProps {
  open: boolean;
  onToggle: () => void;
  ref: RefObject<HTMLButtonElement | null>;
}

/** The chevron beside the wordmark that opens the socials on phones */
export const SocialMenuToggle = ({ open, onToggle, ref }: ToggleProps) => (
  <button
    aria-controls={menuId}
    aria-expanded={open}
    aria-label="Social links"
    className="-ml-0.5 flex h-11 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors duration-200 hover:text-foreground sm:hidden"
    onClick={onToggle}
    ref={ref}
    type="button"
  >
    <ChevronDown
      aria-hidden="true"
      className={cn(
        "size-4 transition-transform duration-500 ease-spring",
        open && "rotate-180"
      )}
      strokeWidth={2.25}
    />
  </button>
);

interface MenuProps {
  open: boolean;
  onClose: () => void;
  toggleRef: RefObject<HTMLButtonElement | null>;
}

/**
 * Phones hide the bar's social icons for space, so they drop down from the
 * wordmark instead: a small glass card just under the bar's left end.
 */
export const SocialMenu = ({ open, onClose, toggleRef }: MenuProps) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    // Opening moves focus in, so keyboard users land on the first profile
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
    <div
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
      <LiquidGlass adaptive contentClassName="flex flex-col p-1.5" radius={22}>
        {socialProfiles.map((link) => (
          <ExternalLink
            className="group flex min-h-11 items-center gap-3 rounded-2xl pr-5 pl-3 text-callout transition-[background-color,scale] duration-300 ease-spring hover:bg-black/[0.05] active:scale-95 dark:hover:bg-white/10"
            href={link.href}
            key={link.label}
            onClick={onClose}
          >
            <link.icon className="size-4 fill-muted-foreground transition-colors duration-200 group-hover:fill-foreground" />
            {link.label}
          </ExternalLink>
        ))}
      </LiquidGlass>
    </div>
  );
};

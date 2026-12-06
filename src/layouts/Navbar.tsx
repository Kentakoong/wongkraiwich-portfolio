import { ClientOnly, Link, useLocation } from "@tanstack/react-router";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

import { ExternalLink } from "@/components/action/ExternalLink";
import { ThemeSwitcher } from "@/components/action/ThemeSwitcher";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { socialProfiles } from "@/constants/social";
import { PageMenu, PageMenuToggle } from "@/layouts/PageMenu";
import { cn } from "@/lib/utils";

// Mapped, not written out: the hover droplet finds each link by its index
const navLinks = [
  { to: "/projects", label: "Work" },
  { to: "/experiences", label: "Experience" },
] as const;

/** How far (px) above or below the links a drag still steers the droplet */
const cancelDistance = 72;
/** How far (px) past the first or last link it still holds that link */
const endReach = 40;

/** The phone menu also holds Home, since there the wordmark opens it */
const menuLinks = [{ to: "/", label: "Home" }, ...navLinks] as const;

// One span, so a flex gap around it never splits the period off
const wordmark = (
  <span>
    wongk<span className="text-link">.</span>
  </span>
);

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

/**
 * A floating liquid-glass capsule. A glass droplet springs to the link you
 * point at, and the capsule answers touch like Apple's interactive glass.
 */
export const Navbar = () => {
  const pathname = useLocation({ select: (location) => location.pathname });
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  const [drop, setDrop] = useState<{ left: number; width: number }>();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const activeIndex = navLinks.findIndex((l) => isActive(pathname, l.to));

  /**
   * The link under a dragging finger, like the lens on an iOS tab bar: it
   * follows sideways even when the finger drifts above or below the bar, and
   * holds the nearest link a little past either end. Dragged well away from
   * the bar, it lets go (null), and lifting the finger there opens nothing.
   */
  const linkAt = (x: number, y: number) => {
    const nav = itemRefs.current
      .find((el) => el !== null)
      ?.closest("nav")
      ?.getBoundingClientRect();
    if (!nav || y < nav.top - cancelDistance || y > nav.bottom + cancelDistance)
      return null;
    if (x < nav.left - endReach || x > nav.right + endReach) return null;
    // The link whose centre is nearest
    let nearest: number | null = null;
    let best = Infinity;
    itemRefs.current.forEach((el, i) => {
      const rect = el?.getBoundingClientRect();
      if (!rect) return;
      const distance = Math.abs(x - (rect.left + rect.width / 2));
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    });
    return nearest;
  };
  const target = hovered ?? (activeIndex >= 0 ? activeIndex : null);

  useLayoutEffect(() => {
    const el = target === null ? null : itemRefs.current[target];
    if (el) setDrop({ left: el.offsetLeft, width: el.offsetWidth });
  }, [target]);

  return (
    // Reserves the space the old sticky bar took, so page layout is unchanged
    <header className="h-16">
      <div className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3">
        <LiquidGlass
          adaptive
          // Its own transition layer, so it holds still while pages slide
          className="vt-navbar pointer-events-auto w-full max-w-[940px]"
          interactive
          // Sliding a finger along the bar moves the droplet; letting go on a
          // link opens it (after the swallowed click)
          onSlide={(x, y) => setHovered(linkAt(x, y))}
          onSlideEnd={(x, y) => {
            setHovered(null);
            const link = itemRefs.current[linkAt(x, y) ?? -1];
            if (link) setTimeout(() => link.click(), 0);
          }}
          contentClassName="flex h-12 items-center justify-between pr-1 pl-3.5 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-3 sm:pl-5"
        >
          <div className="flex items-center justify-self-start">
            {/* The "wongk." wordmark; the favicon carries the same mark. On
                phones it opens the page menu, which holds Home. */}
            <Link
              aria-label="Wongkraiwich Chuenchomphu, home"
              className="hidden min-h-11 items-center font-heading text-body font-semibold whitespace-nowrap sm:flex"
              to="/"
            >
              {wordmark}
            </Link>
            <PageMenuToggle
              onToggle={() => setMenuOpen((open) => !open)}
              open={menuOpen}
              ref={menuToggleRef}
            >
              {wordmark}
            </PageMenuToggle>
          </div>

          {/* The droplet follows the mouse; focus moves it too (onFocus below).
              On phones the pages live in the wordmark's menu instead. */}
          {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
          <nav
            aria-label="Primary"
            className="relative hidden sm:block"
            onMouseLeave={() => setHovered(null)}
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-y-1.5 rounded-full bg-black/[0.05] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.55),0_1px_2px_rgb(0_0_0/0.06)] transition-[left,width,opacity] duration-500 ease-spring dark:bg-white/10 dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]",
                target === null && "opacity-0"
              )}
              style={drop}
            />
            <ul className="flex items-center">
              {navLinks.map(({ to, label }, i) => {
                const active = isActive(pathname, to);
                return (
                  <li key={label}>
                    <Link
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative flex min-h-11 items-center rounded-full px-2.5 text-caption transition-[color,transform] duration-[150ms,300ms] ease-spring active:scale-95 sm:px-3 sm:text-[0.8125rem]",
                        active
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                      onBlur={() => setHovered(null)}
                      onFocus={() => setHovered(i)}
                      onMouseEnter={() => setHovered(i)}
                      ref={(el) => {
                        itemRefs.current[i] = el;
                      }}
                      to={to}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center justify-self-end">
            {socialProfiles.map((link) => (
              <ExternalLink
                aria-label={link.label}
                className="group relative flex size-11 items-center justify-center rounded-full transition-transform duration-300 ease-spring before:absolute before:inset-1.5 before:rounded-full before:transition-colors before:duration-300 hover:before:bg-black/[0.05] active:scale-90 dark:hover:before:bg-white/10"
                href={link.href}
                key={link.label}
              >
                <link.icon className="relative size-4 fill-muted-foreground transition-colors duration-200 group-hover:fill-foreground" />
              </ExternalLink>
            ))}
            {/* The theme is only known in the browser; keep its space meanwhile */}
            <ClientOnly fallback={<span className="size-11" />}>
              <ThemeSwitcher />
            </ClientOnly>
          </div>
        </LiquidGlass>
        <PageMenu
          isCurrent={(to) => isActive(pathname, to)}
          links={menuLinks}
          onClose={closeMenu}
          open={menuOpen}
          toggleRef={menuToggleRef}
        />
      </div>
    </header>
  );
};

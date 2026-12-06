import type { ComponentProps, MouseEvent } from "react";

import { startExit } from "@/features/exit/exit";

/**
 * A link to another site: opens in a new tab without handing it our window.
 * Links to sites we know (GitHub, LinkedIn, npm) instead transition into an
 * outline of that site and open it here. Modifier clicks still get a new tab.
 */
export function ExternalLink({
  children,
  href,
  onClick,
  ...props
}: ComponentProps<"a">) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    const plain =
      e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
    if (e.defaultPrevented || !plain || !href) return;
    if (startExit(href, e.currentTarget)) e.preventDefault();
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      rel="noopener noreferrer"
      target="_blank"
      {...props}
    >
      {children}
    </a>
  );
}

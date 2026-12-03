import type { ComponentProps } from "react";

/** A link to another site: opens in a new tab without handing it our window. */
export function ExternalLink({ children, ...props }: ComponentProps<"a">) {
  return (
    <a rel="noopener noreferrer" target="_blank" {...props}>
      {children}
    </a>
  );
}

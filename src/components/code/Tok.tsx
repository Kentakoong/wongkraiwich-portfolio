import type { ReactNode } from "react";

/** Full class names, so Tailwind sees them. Colours are the --syntax-* tokens. */
const kinds = {
  keyword: "text-syntax-keyword",
  string: "text-syntax-string",
  number: "text-syntax-number",
  type: "text-syntax-type",
  fn: "text-syntax-function",
  prop: "text-syntax-property",
  punct: "text-syntax-punct",
} as const;

/** One highlighted token in a hand-written code snippet. */
export function Tok({
  k,
  className,
  children,
}: {
  k: keyof typeof kinds;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span className={className ? `${kinds[k]} ${className}` : kinds[k]}>
      {children}
    </span>
  );
}

import { cn } from "@/lib/utils";

/**
 * An organisation's logo on a white app-icon tile, in both themes (the logos
 * are drawn for white). Wordmarks are inset so they don't touch the corners.
 */
export function Logo({ src, className }: { src?: string; className?: string }) {
  const tile = "shrink-0 rounded-[22.5%]";
  if (!src) {
    return (
      <span aria-hidden="true" className={cn(tile, "bg-surface", className)} />
    );
  }
  const remote = src.startsWith("http");
  return (
    <img
      alt=""
      className={cn(
        tile,
        "bg-white object-contain ring-1 ring-black/[0.06] dark:ring-white/10",
        src.includes("wordmark") && "px-[10%]",
        className
      )}
      decoding="async"
      height={48}
      loading="lazy"
      // GitHub avatars take a size; local logos are already small
      src={remote ? `${src}?s=96` : src}
      width={48}
    />
  );
}

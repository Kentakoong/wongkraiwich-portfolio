import { cn } from "@/lib/utils";

/*
 * A macOS window's close, minimise and zoom buttons, drawn as an inactive
 * window draws them: grey until you point at the group, then in colour with
 * their symbols, as macOS does. Decoration only, so they don't do anything.
 */

const lights = [
  {
    fill: "group-hover/lights:bg-[#ff5f57]",
    ink: "#4d0000",
    // Close: a small ×
    glyph: <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" strokeWidth="1.3" />,
  },
  {
    fill: "group-hover/lights:bg-[#febc2e]",
    ink: "#985700",
    // Minimise: a dash
    glyph: <path d="M2.75 6h6.5" strokeWidth="1.4" />,
  },
  {
    fill: "group-hover/lights:bg-[#28c840]",
    ink: "#006500",
    // Full screen: two triangles pointing out from the centre
    glyph: (
      <path
        d="M3.4 8.6V4.6l4 4zM8.6 3.4v4l-4-4z"
        fill="currentColor"
        stroke="none"
      />
    ),
  },
];

export function TrafficLights({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("group/lights flex gap-2", className)}
    >
      {lights.map(({ fill, ink, glyph }, i) => (
        <span
          className={cn(
            "flex size-3 items-center justify-center rounded-full bg-white/15 shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.25)] transition-colors duration-150",
            fill
          )}
          key={i}
        >
          <svg
            className="size-3 opacity-0 transition-opacity duration-150 group-hover/lights:opacity-100"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            style={{ color: ink }}
            viewBox="0 0 12 12"
          >
            {glyph}
          </svg>
        </span>
      ))}
    </span>
  );
}

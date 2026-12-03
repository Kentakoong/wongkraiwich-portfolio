import { cn } from "@/lib/utils";

/** Two rows of the keypad; operators get the accent. */
const keys = ["sin", "cos", "tan", "÷", "7", "8", "9", "×"];
const operators = new Set(["÷", "×"]);

/** Mirai Calculator's tile art: a display and a slice of the keypad. */
export function CalculatorFace() {
  return (
    <div className="mt-auto w-full max-w-sm pt-10 pb-10">
      <div className="rounded-xl bg-surface-raised p-5 text-right">
        <p className="font-mono text-callout text-tertiary-foreground">
          sin(π/2) + √16
        </p>
        <p className="mt-1 font-heading text-5xl font-light tracking-tight tabular-nums">
          5
        </p>
      </div>
      <div
        aria-hidden="true"
        className="mt-2 grid grid-cols-4 gap-2 text-callout font-medium"
      >
        {keys.map((k) => (
          <span
            className={cn(
              "flex h-10 items-center justify-center rounded-lg",
              operators.has(k)
                ? "bg-accent-blue text-white"
                : "bg-surface-raised text-muted-foreground"
            )}
            key={k}
          >
            {k}
          </span>
        ))}
      </div>
    </div>
  );
}

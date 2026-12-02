import { cn } from "@/lib/utils";

export function Logo({
  className,
  tone = "dark",
  showWordmark = true,
}: {
  className?: string;
  tone?: "dark" | "light";
  showWordmark?: boolean;
}) {
  const dark = tone === "dark";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative grid h-8 w-8 place-items-center rounded-[8px]",
          dark ? "bg-lime" : "bg-ink"
        )}
        aria-hidden
      >
        <svg
          viewBox="0 0 32 32"
          className="h-[25px] w-[25px]"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="7"
            y="7"
            width="17"
            height="17"
            rx="3"
            stroke={dark ? "#0a0b0d" : "#d9f65a"}
            strokeWidth="2.4"
          />
          <path
            d="M12 12h13a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V12Z"
            fill={dark ? "#0a0b0d" : "#d9f65a"}
          />
          <path
            d="M17 17h6M17 21h7"
            stroke={dark ? "#d9f65a" : "#0a0b0d"}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {showWordmark && (
        <span
          className={cn(
            "font-display text-[21px] font-semibold tracking-[-0.05em]",
            dark ? "text-paper" : "text-ink"
          )}
        >
          decksy
        </span>
      )}
    </span>
  );
}

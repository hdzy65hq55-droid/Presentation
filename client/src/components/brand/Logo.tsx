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
          dark ? "bg-lime" : "bg-ink",
        )}
        aria-hidden
      >
        <span
          className={cn(
            "absolute left-[7px] top-[8px] h-[8px] w-[18px] rounded-[2px]",
            dark ? "bg-ink" : "bg-lime",
          )}
        />
        <span
          className={cn(
            "absolute bottom-[8px] left-[7px] h-[3px] w-[10px] rounded-[1px]",
            dark ? "bg-ink" : "bg-lime",
          )}
        />
        <span
          className={cn(
            "absolute bottom-[8px] right-[7px] h-[3px] w-[5px] rounded-[1px]",
            dark ? "bg-ink/45" : "bg-lime/45",
          )}
        />
      </span>
      {showWordmark && (
        <span
          className={cn(
            "font-display text-[21px] font-semibold tracking-[-0.05em]",
            dark ? "text-paper" : "text-ink",
          )}
        >
          slidely
        </span>
      )}
    </span>
  );
}

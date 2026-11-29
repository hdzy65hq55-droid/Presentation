import { type SlideLayout, layoutLabels } from "@/data/decks";
import { cn } from "@/lib/utils";

const layouts: SlideLayout[] = [
  "title",
  "bullets",
  "quote",
  "image",
  "stats",
  "section",
  "comparison",
  "timeline",
];

function Bar({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return <span className={cn("block rounded-[1px] bg-current", className)} style={style} />;
}

function Schematic({ layout }: { layout: SlideLayout }) {
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[3px] bg-white/[0.04] p-1.5 text-white/55">
      {layout === "title" && (
        <div className="flex h-full flex-col justify-end gap-[3px]">
          <Bar className="h-[3px] w-3 opacity-40" />
          <Bar className="h-[6px] w-4/5" />
          <Bar className="h-[6px] w-3/5" />
          <Bar className="mt-[2px] h-[2px] w-2/5 opacity-30" />
        </div>
      )}
      {layout === "section" && (
        <div className="flex h-full flex-col justify-between">
          <Bar className="h-[2px] w-4 bg-lime/70" />
          <div className="flex items-end justify-between">
            <div className="space-y-[3px]">
              <Bar className="h-[2px] w-4 opacity-40" />
              <Bar className="h-[6px] w-10" />
            </div>
            <span className="font-display text-[14px] leading-none opacity-20">01</span>
          </div>
        </div>
      )}
      {layout === "bullets" && (
        <div className="grid h-full grid-cols-[0.9fr_1.1fr] items-center gap-1.5">
          <div className="space-y-[3px]">
            <Bar className="h-[5px] w-full" />
            <Bar className="h-[5px] w-3/4" />
          </div>
          <div className="space-y-[3px]">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-[3px] border-t border-white/10 pt-[2px]">
                <span className="h-[2px] w-[2px] rounded-full bg-lime/70" />
                <Bar className="h-[2px] flex-1 opacity-60" />
              </div>
            ))}
          </div>
        </div>
      )}
      {layout === "quote" && (
        <div className="flex h-full flex-col justify-center gap-[3px] px-1">
          <span className="font-serif text-[12px] leading-none opacity-40">“</span>
          <Bar className="h-[3px] w-full" />
          <Bar className="h-[3px] w-5/6" />
          <Bar className="h-[3px] w-2/3" />
          <Bar className="mt-[2px] h-[1.5px] w-1/4 bg-lime/70" />
        </div>
      )}
      {layout === "image" && (
        <div className="grid h-full grid-cols-[1fr_0.9fr] gap-1.5">
          <div className="flex flex-col justify-center gap-[3px]">
            <Bar className="h-[2px] w-3 opacity-40" />
            <Bar className="h-[5px] w-full" />
            <Bar className="h-[5px] w-4/5" />
            <Bar className="mt-[2px] h-[2px] w-3/5 opacity-30" />
          </div>
          <div className="relative overflow-hidden rounded-[2px] bg-lime/40">
            <span className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40" />
          </div>
        </div>
      )}
      {layout === "stats" && (
        <div className="flex h-full flex-col justify-center gap-1.5">
          <Bar className="h-[3px] w-1/2" />
          <div className="grid grid-cols-3 gap-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-[2px] border-t border-white/20 pt-[3px]">
                <Bar className="h-[7px] w-4/5 bg-lime/70" />
                <Bar className="h-[1.5px] w-full opacity-40" />
              </div>
            ))}
          </div>
        </div>
      )}
      {layout === "comparison" && (
        <div className="flex h-full flex-col gap-1.5">
          <Bar className="h-[3px] w-2/5" />
          <div className="grid flex-1 grid-cols-2 gap-1">
            <div className="space-y-[2px] border border-white/15 p-[3px]">
              <Bar className="h-[1.5px] w-1/2 opacity-40" />
              <Bar className="h-[1.5px] w-full opacity-50" />
              <Bar className="h-[1.5px] w-4/5 opacity-50" />
            </div>
            <div className="space-y-[2px] border border-lime/40 bg-lime/10 p-[3px]">
              <Bar className="h-[1.5px] w-1/2 bg-lime/70" />
              <Bar className="h-[1.5px] w-full opacity-60" />
              <Bar className="h-[1.5px] w-4/5 opacity-60" />
            </div>
          </div>
        </div>
      )}
      {layout === "timeline" && (
        <div className="flex h-full flex-col justify-center gap-2">
          <Bar className="h-[3px] w-1/2" />
          <div className="relative flex justify-between">
            <span className="absolute left-0 right-0 top-[2px] h-px bg-white/20" />
            {[0, 1, 2].map((i) => (
              <div key={i} className="relative flex w-1/4 flex-col gap-[3px]">
                <span
                  className={cn(
                    "mb-[3px] h-[4px] w-[4px] rounded-full",
                    i === 0 ? "bg-lime" : "border border-lime/60",
                  )}
                />
                <Bar className="h-[1.5px] w-full opacity-50" />
                <Bar className="h-[1.5px] w-3/4 opacity-30" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function LayoutPicker({
  value,
  onChange,
  columns = 4,
  compact = false,
}: {
  value: SlideLayout;
  onChange: (layout: SlideLayout) => void;
  columns?: 2 | 4;
  compact?: boolean;
}) {
  return (
    <div className={cn("grid gap-2", columns === 4 ? "grid-cols-4" : "grid-cols-2")}>
      {layouts.map((layout) => (
        <button
          key={layout}
          onClick={() => onChange(layout)}
          className={cn(
            "group rounded-lg border p-1.5 text-left transition-all",
            value === layout
              ? "border-lime/60 bg-lime/[0.07]"
              : "border-white/10 bg-white/[0.02] hover:border-white/25",
          )}
        >
          <Schematic layout={layout} />
          {!compact && (
            <span
              className={cn(
                "mt-1.5 block px-0.5 text-[10.5px]",
                value === layout ? "text-lime" : "text-white/45",
              )}
            >
              {layoutLabels[layout]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

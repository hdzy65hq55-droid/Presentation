import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Modal({
  open,
  onClose,
  children,
  className,
  tone = "dark",
  labelledBy,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
  labelledBy?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-5">
      <div
        className="absolute inset-0 bg-ink/75 backdrop-blur-[3px] animate-in fade-in duration-200"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={cn(
          "relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-t-2xl border p-6 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.7)] animate-in fade-in zoom-in-95 slide-in-from-bottom-4 duration-200 sm:max-w-lg sm:rounded-2xl thin-scroll",
          tone === "dark"
            ? "border-white/12 bg-[#12141a] text-paper"
            : "border-ink/12 bg-paper text-ink",
          className,
        )}
      >
        <button
          onClick={onClose}
          aria-label="Zamknij"
          className={cn(
            "absolute right-4 top-4 rounded-full p-2 transition-colors",
            tone === "dark"
              ? "text-white/40 hover:bg-white/10 hover:text-white"
              : "text-ink/40 hover:bg-ink/5 hover:text-ink",
          )}
        >
          <X className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "lime" | "ink" | "paper" | "outline" | "ghost" | "dark" | "darkOutline";
type Size = "sm" | "md" | "lg" | "icon";

const variants: Record<Variant, string> = {
  lime: "bg-lime text-ink hover:bg-lime-deep active:bg-lime-deep",
  ink: "bg-ink text-paper hover:bg-ink-3",
  paper: "bg-paper text-ink hover:bg-white",
  outline: "border border-ink/20 text-ink hover:border-ink/45 hover:bg-ink/[0.04]",
  ghost: "text-ink/65 hover:text-ink hover:bg-ink/[0.05]",
  dark: "border border-white/10 bg-white/[0.06] text-paper hover:bg-white/[0.11]",
  darkOutline: "border border-white/14 text-paper/80 hover:border-white/35 hover:text-paper",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
  icon: "h-9 w-9 p-0",
};

export function Button({
  variant = "lime",
  size = "md",
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  children?: ReactNode;
}) {
  return (
    <button
      className={cn(
        "inline-flex select-none items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-45",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

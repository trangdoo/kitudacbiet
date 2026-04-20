import { forwardRef } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "accent" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-brand-600 hover:bg-brand-700 text-white shadow-sm shadow-brand-600/20",
  secondary: "bg-[color:var(--panel-alt)] border border-[color:var(--border)] hover:border-accent-500 hover:bg-accent-500/10 text-[color:var(--text)] hover:text-accent-300",
  accent: "bg-accent-500 hover:bg-accent-600 text-white shadow-sm shadow-accent-500/20",
  ghost: "bg-transparent hover:bg-[color:var(--panel-alt)] text-[color:var(--text)]",
  danger: "bg-red-600 hover:bg-red-700 text-white",
};

const SIZES: Record<Size, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { className, variant = "primary", size = "md", ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "focus:outline-none focus:ring-2 focus:ring-brand-500/50",
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...rest}
    />
  );
});

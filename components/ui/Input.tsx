import { forwardRef } from "react";
import { cn } from "@/lib/cn";

type Props = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, Props>(function Input(
  { className, ...rest },
  ref
) {
  return (
    <input
      ref={ref}
      className={cn(
        "h-10 w-full rounded-lg border border-[color:var(--border)] bg-[color:var(--panel-alt)] px-3 text-sm text-[color:var(--text)]",
        "placeholder:text-[color:var(--muted)]",
        "focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500",
        "transition-colors",
        className
      )}
      {...rest}
    />
  );
});

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ className, ...rest }, ref) {
    return (
      <textarea
        ref={ref}
        className={cn(
          "min-h-[120px] w-full rounded-lg border border-[color:var(--border)] bg-[color:var(--panel-alt)] p-3 text-sm text-[color:var(--text)]",
          "placeholder:text-[color:var(--muted)]",
          "focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500",
          className
        )}
        {...rest}
      />
    );
  }
);

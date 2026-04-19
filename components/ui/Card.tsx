import { cn } from "@/lib/cn";

type Props = React.HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...rest }: Props) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[color:var(--border)] bg-white p-4 shadow-sm",
        className
      )}
      {...rest}
    />
  );
}

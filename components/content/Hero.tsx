import { cn } from "@/lib/cn";

type Props = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
};

export function Hero({ title, subtitle, actions, className }: Props) {
  return (
    <section className={cn("text-center space-y-3 sm:space-y-4", className)}>
      <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
        <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
          {title}
        </span>
      </h1>
      {subtitle ? (
        <p className="mx-auto max-w-2xl text-sm sm:text-base text-[color:var(--muted)]">
          {subtitle}
        </p>
      ) : null}
      {actions ? (
        <div className="flex flex-wrap justify-center gap-3 pt-2">{actions}</div>
      ) : null}
    </section>
  );
}

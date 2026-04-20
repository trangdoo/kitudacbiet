import { cn } from "@/lib/cn";

type Props = {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({ title, subtitle, id, className, children }: Props) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 rounded-2xl border border-[color:var(--border)] bg-white p-5 sm:p-8 shadow-sm",
        className
      )}
    >
      {title ? (
        <header className="mb-5 space-y-1">
          <h2 className="group inline-block origin-left cursor-default border-b-2 border-brand-500 pb-1 text-xl sm:text-2xl font-bold text-[color:var(--text)] transition-all duration-300 hover:scale-105 hover:border-accent-500 hover:text-accent-600">
            {title}
          </h2>
          {subtitle ? (
            <p className="text-sm text-[color:var(--muted)]">{subtitle}</p>
          ) : null}
        </header>
      ) : null}
      {children}
    </section>
  );
}

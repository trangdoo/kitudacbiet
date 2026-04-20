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
        "card-dark scroll-mt-20 rounded-2xl p-5 sm:p-8",
        className
      )}
    >
      {title ? (
        <header className="relative z-[1] mb-5 space-y-1">
          <h2 className="group inline-block origin-left cursor-default border-b-2 border-brand-500 pb-1 text-xl sm:text-2xl font-bold text-white transition-all duration-300 hover:scale-105 hover:border-accent-500 hover:text-accent-400">
            {title}
          </h2>
          {subtitle ? (
            <p className="text-sm text-slate-400">{subtitle}</p>
          ) : null}
        </header>
      ) : null}
      <div className="relative z-[1]">{children}</div>
    </section>
  );
}

import { cn } from "@/lib/cn";

export type Stat = { value: string; label: string };

type Props = {
  items: Stat[];
  className?: string;
};

export function StatsBanner({ items, className }: Props) {
  return (
    <section
      className={cn(
        "card-dark rounded-2xl px-4 py-6 sm:py-8",
        className
      )}
    >
      <div className="relative z-[1] mx-auto flex max-w-4xl items-stretch justify-around divide-x divide-[color:var(--border)] text-center">
        {items.map((s, i) => (
          <div key={i} className="flex-1 px-3 sm:px-6">
            <div className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-2xl font-extrabold leading-tight text-transparent sm:text-4xl">
              {s.value}
            </div>
            <div className="mt-1 text-xs sm:text-sm text-[color:var(--muted)]">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

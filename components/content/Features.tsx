import { cn } from "@/lib/cn";

export type Feature = { icon: string; title: string; description?: string };

export function Features({ items, className }: { items: Feature[]; className?: string }) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((f, i) => (
        <div
          key={i}
          className="group flex items-start gap-3 rounded-lg border border-[color:var(--border)] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:border-accent-500 hover:shadow-md hover:shadow-accent-500/15"
        >
          <span className="text-xl shrink-0 transition-transform duration-300 group-hover:scale-110" aria-hidden>
            {f.icon}
          </span>
          <div>
            <div className="inline-block origin-left font-medium text-[color:var(--text)] transition-all duration-300 group-hover:scale-105 group-hover:text-accent-600">
              {f.title}
            </div>
            {f.description ? (
              <div className="text-sm text-[color:var(--muted)]">{f.description}</div>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

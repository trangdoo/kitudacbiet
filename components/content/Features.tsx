import { cn } from "@/lib/cn";

export type Feature = { icon: string; title: string; description?: string };

export function Features({ items, className }: { items: Feature[]; className?: string }) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((f, i) => (
        <div
          key={i}
          className="card-dark group flex items-start gap-3 rounded-lg p-4 transition-all duration-300"
        >
          <div className="relative z-[1] flex items-start gap-3">
            <span
              className="shrink-0 text-xl transition-transform duration-300 group-hover:scale-110"
              aria-hidden
            >
              {f.icon}
            </span>
            <div>
              <div className="inline-block origin-left font-medium text-white transition-all duration-300 group-hover:scale-105 group-hover:text-accent-400">
                {f.title}
              </div>
              {f.description ? (
                <div className="text-sm text-slate-400">{f.description}</div>
              ) : null}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

import { cn } from "@/lib/cn";

export type Feature = { icon: string; title: string; description?: string };

export function Features({ items, className }: { items: Feature[]; className?: string }) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((f, i) => (
        <div
          key={i}
          className="flex items-start gap-3 rounded-lg border border-[color:var(--border)] bg-white p-4 shadow-sm"
        >
          <span className="text-xl shrink-0" aria-hidden>
            {f.icon}
          </span>
          <div>
            <div className="font-medium text-[color:var(--text)]">{f.title}</div>
            {f.description ? (
              <div className="text-sm text-[color:var(--muted)]">{f.description}</div>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

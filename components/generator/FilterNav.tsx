import Link from "next/link";
import { FONT_CATEGORIES } from "./fontCategories";

export function FilterNav() {
  return (
    <nav aria-label="Danh mục font" className="space-y-2">
      <div className="text-xs font-semibold text-[color:var(--muted)]">
        Nhảy tới danh mục:
      </div>
      <div className="flex flex-wrap gap-2">
        {FONT_CATEGORIES.map((c) => (
          <Link
            key={c.id}
            href={`#section-${c.id}`}
            className="inline-flex items-center gap-1 rounded-full border border-[color:var(--border)] bg-[color:var(--panel-alt)] px-3 py-1.5 text-xs font-medium text-[color:var(--text)] transition-colors hover:border-brand-500 hover:bg-brand-500/15 hover:text-brand-300"
          >
            <span aria-hidden>{c.emoji}</span>
            <span>{c.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

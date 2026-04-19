import { FontCard } from "./FontCard";
import type { FontCategory } from "@/lib/fontLibrary";

type Props = {
  category: FontCategory;
};

export function FontCategorySection({ category }: Props) {
  return (
    <section id={`section-${category.id}`} className="scroll-mt-32">
      <h3 className="mb-3 flex items-center gap-2 border-b-2 border-brand-500 pb-2 text-lg font-semibold text-[color:var(--text)]">
        <span aria-hidden className="text-xl">
          {category.emoji}
        </span>
        <span>{category.label}</span>
        <span className="ml-auto text-xs font-normal text-[color:var(--muted)]">
          {category.fonts.length} font
        </span>
      </h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {category.fonts.map((fontKey) => (
          <FontCard key={fontKey} fontKey={fontKey} />
        ))}
      </div>
    </section>
  );
}

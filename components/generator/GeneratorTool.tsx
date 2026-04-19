import { GeneratorInput } from "./GeneratorInput";
import { FilterNav } from "./FilterNav";
import { FontCategorySection } from "./FontCategorySection";
import { FONT_CATEGORIES, TOTAL_FONT_COUNT } from "./fontCategories";

type Props = {
  /** Only render a subset of categories (e.g. for /generate preview) */
  categoryIds?: string[];
  showFilter?: boolean;
  showCount?: boolean;
};

export function GeneratorTool({
  categoryIds,
  showFilter = true,
  showCount = true,
}: Props) {
  const categories = categoryIds
    ? FONT_CATEGORIES.filter((c) => categoryIds.includes(c.id))
    : FONT_CATEGORIES;

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[color:var(--border)] bg-white p-4 sm:p-6 space-y-5 shadow-sm">
        <GeneratorInput />
        {showFilter ? <FilterNav /> : null}
        {showCount ? (
          <div className="rounded-lg bg-brand-50 px-4 py-2 text-center text-sm">
            <span className="font-semibold text-brand-700">
              ✨ {TOTAL_FONT_COUNT} font
            </span>{" "}
            <span className="text-[color:var(--muted)]">
              sẵn sàng — nhập để xem trực tiếp, copy một chạm.
            </span>
          </div>
        ) : null}
      </div>

      <div className="space-y-8">
        {categories.map((c) => (
          <FontCategorySection key={c.id} category={c} />
        ))}
      </div>
    </div>
  );
}

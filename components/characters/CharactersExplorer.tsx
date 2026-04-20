"use client";

import { useMemo, useState } from "react";
import { CHARACTER_CATEGORIES } from "@/lib/characterCategories";
import { useToast } from "@/store/toast";
import { cn } from "@/lib/cn";

const ALL_ID = "all";

export function CharactersExplorer() {
  const [activeCat, setActiveCat] = useState<string>(ALL_ID);
  const [selected, setSelected] = useState<string[]>([]);
  const push = useToast((s) => s.push);

  const filtered = useMemo(() => {
    return activeCat === ALL_ID
      ? CHARACTER_CATEGORIES
      : CHARACTER_CATEGORIES.filter((c) => c.id === activeCat);
  }, [activeCat]);

  const totalCount = useMemo(
    () => CHARACTER_CATEGORIES.reduce((sum, c) => sum + c.chars.length, 0),
    [],
  );

  const combined = selected.join("");

  const handleAdd = (ch: string) => {
    setSelected((prev) => [...prev, ch]);
  };

  const handleRemoveAt = (index: number) => {
    setSelected((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClear = () => {
    setSelected([]);
  };

  const handleCopyCombined = async () => {
    if (!combined) {
      push("Chưa có ký tự nào được chọn", "info");
      return;
    }
    try {
      await navigator.clipboard.writeText(combined);
      push(`Đã copy: ${combined}`, "success");
    } catch {
      push("Không thể copy - hãy copy thủ công", "error");
    }
  };

  const handleQuickCopy = async (ch: string) => {
    try {
      await navigator.clipboard.writeText(ch);
      push(`Đã copy: ${ch}`, "success");
    } catch {
      push("Không thể copy", "error");
    }
  };

  return (
    <div className="space-y-6">
      {/* Selection box */}
      <div className="sticky top-16 z-20 rounded-2xl border-2 border-accent-200 bg-gradient-to-br from-white to-accent-50/50 p-4 shadow-md shadow-accent-500/10 backdrop-blur-sm">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-500 text-white" aria-hidden>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M16 11V7a4 4 0 0 0-8 0v4" />
                <rect x="3" y="11" width="18" height="11" rx="2" />
              </svg>
            </span>
            <div>
              <div className="text-sm font-semibold text-[color:var(--text)]">
                Kho ký tự của bạn
              </div>
              <div className="text-xs text-[color:var(--muted)]">
                Bấm ký tự bên dưới để thêm - ghép lại rồi copy một lần
              </div>
            </div>
          </div>
          <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-accent-100 px-2 text-xs font-semibold text-accent-700">
            {selected.length}
          </span>
        </div>

        <div
          className={cn(
            "min-h-[3rem] rounded-lg border border-dashed border-accent-200 bg-white p-2 transition-colors",
            selected.length === 0 && "flex items-center justify-center",
          )}
        >
          {selected.length === 0 ? (
            <span className="text-sm text-[color:var(--muted)]">
              Chưa có ký tự nào. Bấm vào ký tự bên dưới để thêm.
            </span>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {selected.map((ch, i) => (
                <button
                  key={`sel-${i}`}
                  type="button"
                  onClick={() => handleRemoveAt(i)}
                  title="Xoá khỏi kho"
                  className="group inline-flex items-center gap-1 rounded-md border border-[color:var(--border)] bg-white px-2 py-1 text-base transition-all duration-200 hover:border-red-400 hover:bg-red-50 hover:text-red-600"
                >
                  <span>{ch}</span>
                  <span aria-hidden className="text-xs text-[color:var(--muted)] opacity-0 transition-opacity group-hover:opacity-100 group-hover:text-red-500">
                    ✕
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {selected.length > 0 ? (
          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1">
              <div className="text-xs uppercase tracking-wide text-[color:var(--muted)]">
                Chuỗi ghép
              </div>
              <div className="truncate text-base font-medium text-[color:var(--text)]">
                {combined}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-[color:var(--border)] bg-white px-3 text-sm font-medium text-[color:var(--muted)] transition-all duration-200 hover:-translate-y-0.5 hover:border-red-400 hover:text-red-600 active:scale-95"
              >
                Xoá hết
              </button>
              <button
                type="button"
                onClick={handleCopyCombined}
                className="group inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent-500 px-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-600 hover:shadow-md active:scale-95"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy chuỗi
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {/* Count */}
      <div className="text-sm text-[color:var(--muted)]">
        <span className="font-semibold text-brand-700">
          {totalCount.toLocaleString("vi-VN")}
        </span>{" "}
        ký tự trong{" "}
        <span className="font-semibold text-brand-700">
          {CHARACTER_CATEGORIES.length}
        </span>{" "}
        danh mục
      </div>

      {/* Category filter pills */}
      <div className="flex flex-wrap gap-2">
        <CategoryPill
          active={activeCat === ALL_ID}
          onClick={() => setActiveCat(ALL_ID)}
          label="Tất cả"
          icon="✨"
        />
        {CHARACTER_CATEGORIES.map((c) => (
          <CategoryPill
            key={c.id}
            active={activeCat === c.id}
            onClick={() => setActiveCat(c.id)}
            label={c.label}
            icon={c.icon}
            count={c.chars.length}
          />
        ))}
      </div>

      {/* Results */}
      <div className="space-y-8">
        {filtered.map((cat) => (
            <section
              key={cat.id}
              id={cat.id}
              className="scroll-mt-24 rounded-xl border border-[color:var(--border)] bg-white p-5 shadow-sm"
            >
              <header className="mb-4 flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-lg font-bold text-[color:var(--text)]">
                  <span className="text-accent-500" aria-hidden>
                    {cat.icon}
                  </span>
                  {cat.label}
                </h2>
                <span className="text-xs text-[color:var(--muted)]">
                  {cat.chars.length} ký tự
                </span>
              </header>

              <div className="grid grid-cols-6 gap-2 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12">
                {cat.chars.map((ch, i) => (
                  <button
                    key={`${cat.id}-${i}-${ch}`}
                    type="button"
                    onClick={() => handleAdd(ch)}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      handleQuickCopy(ch);
                    }}
                    title={`Bấm để thêm vào kho • Chuột phải để copy nhanh`}
                    className={cn(
                      "group flex aspect-square items-center justify-center rounded-lg border border-[color:var(--border)] bg-white text-xl transition-all duration-200",
                      "hover:-translate-y-0.5 hover:scale-110 hover:border-accent-500 hover:bg-accent-50 hover:text-accent-600 hover:shadow-md hover:shadow-accent-500/20",
                      "active:scale-95",
                    )}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </section>
          ))}
      </div>
    </div>
  );
}

function CategoryPill({
  active,
  onClick,
  label,
  icon,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  icon: string;
  count?: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all duration-200 active:scale-95",
        active
          ? "border-brand-600 bg-brand-600 text-white shadow-sm shadow-brand-600/30"
          : "border-[color:var(--border)] bg-white text-[color:var(--muted)] hover:-translate-y-0.5 hover:border-accent-500 hover:text-accent-600 hover:shadow-sm",
      )}
    >
      <span aria-hidden>{icon}</span>
      <span>{label}</span>
      {count != null ? (
        <span
          className={cn(
            "ml-1 rounded-full px-1.5 py-px text-xs font-normal",
            active ? "bg-white/20 text-white" : "bg-slate-100 text-[color:var(--muted)]",
          )}
        >
          {count}
        </span>
      ) : null}
    </button>
  );
}

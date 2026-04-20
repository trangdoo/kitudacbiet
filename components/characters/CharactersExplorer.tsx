"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CHARACTER_CATEGORIES } from "@/lib/characterCategories";
import { useToast } from "@/store/toast";
import { cn } from "@/lib/cn";

const ALL_ID = "all";

export function CharactersExplorer() {
  const [activeCat, setActiveCat] = useState<string>(ALL_ID);
  const [selected, setSelected] = useState<string[]>([]);
  const push = useToast((s) => s.push);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const selectCategory = (id: string) => {
    setActiveCat(id);
    requestAnimationFrame(() => {
      const target =
        id === ALL_ID ? resultsRef.current : document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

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
      <div className="sticky top-16 z-20 rounded-2xl border-2 border-accent-500/40 bg-gradient-to-br from-[color:var(--panel)] to-[color:var(--panel-alt)] p-4 shadow-md shadow-accent-500/10 backdrop-blur-sm">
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
          <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-accent-500/20 px-2 text-xs font-semibold text-accent-300">
            {selected.length}
          </span>
        </div>

        <div
          className={cn(
            "min-h-[3rem] rounded-lg border border-dashed border-accent-500/40 bg-[#050817]/60 p-2 transition-colors",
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
                  className="group inline-flex items-center gap-1 rounded-md border border-[color:var(--border)] bg-[color:var(--panel-alt)] px-2 py-1 text-base text-[color:var(--text)] transition-all duration-200 hover:border-red-400 hover:bg-red-500/20 hover:text-red-300"
                >
                  <span>{ch}</span>
                  <span aria-hidden className="text-xs text-[color:var(--muted)] opacity-0 transition-opacity group-hover:opacity-100 group-hover:text-red-400">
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
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-[color:var(--border)] bg-[color:var(--panel-alt)] px-3 text-sm font-medium text-[color:var(--muted)] transition-all duration-200 hover:-translate-y-0.5 hover:border-red-400 hover:text-red-400 active:scale-95"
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
          onClick={() => selectCategory(ALL_ID)}
          label="Tất cả"
          icon="✨"
        />
        {CHARACTER_CATEGORIES.map((c) => (
          <CategoryPill
            key={c.id}
            active={activeCat === c.id}
            onClick={() => selectCategory(c.id)}
            label={c.label}
            icon={c.icon}
            count={c.chars.length}
          />
        ))}
      </div>

      {/* Results */}
      <div ref={resultsRef} className="scroll-mt-24 space-y-8">
        {filtered.map((cat) => (
          <CategorySection
            key={cat.id}
            cat={cat}
            onAdd={handleAdd}
            onQuickCopy={handleQuickCopy}
          />
        ))}
      </div>
    </div>
  );
}

const INITIAL_BATCH = 80;
const BATCH_SIZE = 80;
const LOAD_DELAY_MS = 280; // simulate progressive reveal

function CategorySection({
  cat,
  onAdd,
  onQuickCopy,
}: {
  cat: {
    id: string;
    label: string;
    icon: string;
    chars: string[];
    groups?: { label: string; chars: string[] }[];
  };
  onAdd: (ch: string) => void;
  onQuickCopy: (ch: string) => void;
}) {
  // Grouped rendering (per-letter A–Z, etc.) — no lazy loading needed
  if (cat.groups && cat.groups.length > 0) {
    return (
      <section
        id={cat.id}
        className="scroll-mt-24 rounded-xl border border-[color:var(--border)] bg-[color:var(--panel)] p-5 shadow-sm"
      >
        <header className="mb-4 flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[color:var(--text)]">
            <span className="text-accent-400" aria-hidden>
              {cat.icon}
            </span>
            {cat.label}
          </h2>
          <span className="text-xs text-[color:var(--muted)]">
            {cat.chars.length.toLocaleString("vi-VN")} ký tự
          </span>
        </header>

        <div className="space-y-2">
          {cat.groups.map((g, gi) => (
            <div
              key={`${cat.id}-g-${gi}`}
              className="flex flex-col gap-2 rounded-lg border border-[color:var(--border)]/70 bg-[color:var(--panel-alt)] p-3 sm:flex-row sm:items-start sm:gap-3"
            >
              <div className="w-20 shrink-0 pt-0.5 text-sm font-bold text-accent-400">
                {g.label}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {g.chars.map((ch, i) => (
                  <button
                    key={`${cat.id}-${gi}-${i}`}
                    type="button"
                    onClick={() => onAdd(ch)}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      onQuickCopy(ch);
                    }}
                    title="Bấm để thêm vào kho • Chuột phải để copy nhanh"
                    className={cn(
                      "inline-flex h-9 min-w-9 items-center justify-center rounded-md border border-[color:var(--border)] bg-[#050817] px-2 text-base text-[color:var(--text)] transition-all duration-200",
                      "hover:-translate-y-0.5 hover:scale-110 hover:border-accent-500 hover:bg-accent-500/20 hover:text-accent-300 hover:shadow-sm",
                      "active:scale-95",
                    )}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  const [shownCount, setShownCount] = useState(() =>
    Math.min(INITIAL_BATCH, cat.chars.length),
  );
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hasMore = shownCount < cat.chars.length;

  useEffect(() => {
    if (!hasMore) return;
    const el = sentinelRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (!e.isIntersecting) return;
        if (timerRef.current) return;
        setLoading(true);
        timerRef.current = setTimeout(() => {
          setShownCount((n) => Math.min(n + BATCH_SIZE, cat.chars.length));
          setLoading(false);
          timerRef.current = null;
        }, LOAD_DELAY_MS);
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [hasMore, cat.chars.length]);

  const shown = cat.chars.slice(0, shownCount);
  const remaining = cat.chars.length - shownCount;
  const nextBatch = Math.min(BATCH_SIZE, remaining);

  return (
    <section
      id={cat.id}
      className="scroll-mt-24 rounded-xl border border-[color:var(--border)] bg-[color:var(--panel)] p-5 shadow-sm"
    >
      <header className="mb-4 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[color:var(--text)]">
          <span className="text-accent-400" aria-hidden>
            {cat.icon}
          </span>
          {cat.label}
        </h2>
        <span className="text-xs text-[color:var(--muted)]">
          {shownCount.toLocaleString("vi-VN")} /{" "}
          {cat.chars.length.toLocaleString("vi-VN")} ký tự
        </span>
      </header>

      <div className="grid grid-cols-6 gap-2 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12">
        {shown.map((ch, i) => (
          <button
            key={`${cat.id}-${i}`}
            type="button"
            onClick={() => onAdd(ch)}
            onContextMenu={(e) => {
              e.preventDefault();
              onQuickCopy(ch);
            }}
            title="Bấm để thêm vào kho • Chuột phải để copy nhanh"
            style={{ animationDelay: `${Math.min(i % BATCH_SIZE, 20) * 15}ms` }}
            className={cn(
              "group flex aspect-square items-center justify-center rounded-lg border border-[color:var(--border)] bg-[color:var(--panel-alt)] text-xl text-[color:var(--text)] transition-all duration-200",
              "animate-[fadeInUp_.35s_ease-out_both]",
              "hover:-translate-y-0.5 hover:scale-110 hover:border-accent-500 hover:bg-accent-500/20 hover:text-accent-300 hover:shadow-md hover:shadow-accent-500/20",
              "active:scale-95",
            )}
          >
            {ch}
          </button>
        ))}

        {loading
          ? Array.from({ length: nextBatch }).map((_, i) => (
              <div
                key={`skeleton-${i}`}
                aria-hidden
                className="aspect-square animate-pulse rounded-lg bg-gradient-to-br from-[color:var(--panel-alt)] via-[color:var(--border)] to-[color:var(--panel-alt)]"
              />
            ))
          : null}
      </div>

      {hasMore ? (
        <div
          ref={sentinelRef}
          className="mt-4 flex items-center justify-center gap-2 text-xs text-[color:var(--muted)]"
        >
          {loading ? (
            <>
              <span
                aria-hidden
                className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-accent-500 border-t-transparent"
              />
              <span>Đang tải ký tự...</span>
            </>
          ) : (
            <span>Cuộn xuống để xem tiếp ({remaining.toLocaleString("vi-VN")})</span>
          )}
        </div>
      ) : null}
    </section>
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
          ? "border-brand-500 bg-brand-600 text-white shadow-sm shadow-brand-600/30"
          : "border-[color:var(--border)] bg-[color:var(--panel-alt)] text-[color:var(--text)] hover:-translate-y-0.5 hover:border-accent-500 hover:text-accent-300 hover:shadow-sm",
      )}
    >
      <span aria-hidden>{icon}</span>
      <span>{label}</span>
      {count != null ? (
        <span
          className={cn(
            "ml-1 rounded-full px-1.5 py-px text-xs font-normal",
            active ? "bg-white/20 text-white" : "bg-[color:var(--panel)] text-[color:var(--muted)]",
          )}
        >
          {count}
        </span>
      ) : null}
    </button>
  );
}

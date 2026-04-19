"use client";

import { useEffect, useState } from "react";
import { useGenerator } from "@/store/generator";
import { cn } from "@/lib/cn";

type Props = {
  threshold?: number;
};

export function StickyInputBar({ threshold = 420 }: Props) {
  const input = useGenerator((s) => s.input);
  const setInput = useGenerator((s) => s.setInput);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return (
    <div
      className={cn(
        "fixed inset-x-0 top-14 z-30 border-b border-[color:var(--border)] bg-white/95 shadow-sm backdrop-blur transition-all",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0"
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center gap-2 px-4 py-2 sm:px-6">
        <span className="hidden shrink-0 text-sm font-semibold text-brand-600 sm:inline">
          ✦ Sửa:
        </span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value.slice(0, 100))}
          placeholder="Nhập để cập nhật tất cả font..."
          className="h-9 flex-1 rounded-lg border border-[color:var(--border)] bg-white px-3 text-sm text-[color:var(--text)] placeholder:text-[color:var(--muted)] focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
        />
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex h-9 shrink-0 items-center rounded-lg bg-brand-600 px-3 text-xs font-medium text-white hover:bg-brand-700"
        >
          ↑ Lên đầu
        </button>
      </div>
    </div>
  );
}

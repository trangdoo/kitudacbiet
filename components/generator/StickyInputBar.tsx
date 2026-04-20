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
        "fixed inset-x-0 top-20 z-30 transition-all duration-300",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-4 opacity-0",
      )}
    >
      <div className="mx-auto w-full max-w-5xl px-3 sm:px-6">
        <div className="relative rounded-2xl border-2 border-accent-400/60 bg-gradient-to-r from-[color:var(--panel)] via-[color:var(--panel-alt)] to-[color:var(--panel)] p-1.5 shadow-lg shadow-accent-500/20 backdrop-blur">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden shrink-0 items-center gap-2 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 px-3 py-2 text-sm font-bold uppercase tracking-wider text-white shadow-sm sm:inline-flex">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/logo.png"
                alt=""
                aria-hidden
                className="h-5 w-5 object-contain"
              />
              Sửa nhanh
            </span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value.slice(0, 100))}
              placeholder="Nhập để cập nhật tất cả font..."
              className="h-11 flex-1 rounded-xl border-2 border-transparent bg-[#050817] px-4 text-base font-medium text-[color:var(--text)] outline-none transition-all duration-200 placeholder:text-[color:var(--muted)] hover:border-accent-400/40 focus:border-accent-500 focus:shadow-inner focus:ring-2 focus:ring-accent-500/30"
            />
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 px-4 text-sm font-semibold text-white shadow-md shadow-brand-600/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-600/40 active:scale-95 sm:px-5"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden
              >
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
              <span className="hidden sm:inline">Lên đầu</span>
            </button>
          </div>
          <span
            aria-hidden
            className="pointer-events-none absolute -top-1 left-6 h-2 w-16 rounded-full bg-gradient-to-r from-accent-400 to-accent-500 blur-sm"
          />
        </div>
      </div>
    </div>
  );
}

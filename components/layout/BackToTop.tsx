"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type Props = {
  variant?: "float" | "inline";
  threshold?: number;
  className?: string;
};

function scrollTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function BackToTop({ variant = "float", threshold = 600, className }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (variant !== "float") return;
    const onScroll = () => setVisible(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant, threshold]);

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={scrollTop}
        className={cn(
          "inline-flex items-center gap-1 rounded-full border border-[color:var(--border)] bg-white px-3 py-1.5 text-xs font-medium text-[color:var(--muted)] transition-colors hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700",
          className
        )}
      >
        <span aria-hidden>↑</span>
        <span>Về đầu trang</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={scrollTop}
      aria-label="Về đầu trang"
      className={cn(
        "fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-lg font-bold text-white shadow-lg shadow-brand-600/30 transition-all hover:bg-brand-700 sm:bottom-8 sm:right-8",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        className
      )}
    >
      ↑
    </button>
  );
}

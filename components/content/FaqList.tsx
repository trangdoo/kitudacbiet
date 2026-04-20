"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

export type FaqItem = { q: string; a: React.ReactNode };

export function FaqList({ items, className }: { items: FaqItem[]; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {items.map((item, i) => (
        <FaqRow key={i} item={item} />
      ))}
    </div>
  );
}

function FaqRow({ item }: { item: FaqItem }) {
  const [open, setOpen] = useState(false);
  const expanded: "true" | "false" = open ? "true" : "false";
  return (
    <div
      className={cn(
        "group rounded-lg border border-[color:var(--border)] bg-[color:var(--panel)] transition-all duration-300",
        "hover:-translate-y-0.5 hover:scale-[1.01] hover:border-accent-500 hover:shadow-md hover:shadow-accent-500/10",
        open && "border-accent-400 shadow-md shadow-accent-500/10"
      )}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={expanded}
        className={cn(
          "flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors duration-200 active:scale-[0.99]",
          open
            ? "text-accent-300"
            : "text-[color:var(--text)] group-hover:text-accent-300"
        )}
      >
        <span className="inline-block origin-left font-medium transition-all duration-300 group-hover:scale-105 group-hover:text-accent-300">
          {item.q}
        </span>
        <span
          aria-hidden
          className={cn(
            "transition-all duration-300",
            open
              ? "rotate-180 text-accent-400"
              : "text-brand-400 group-hover:text-accent-400"
          )}
        >
          ▾
        </span>
      </button>
      {open ? (
        <div className="px-4 pb-4 text-sm text-[color:var(--muted)] leading-relaxed">
          {item.a}
        </div>
      ) : null}
    </div>
  );
}

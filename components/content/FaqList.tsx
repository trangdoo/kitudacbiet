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
    <div className="rounded-lg border border-[color:var(--border)] bg-white">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={expanded}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-[color:var(--text)]"
      >
        <span className="font-medium">{item.q}</span>
        <span
          aria-hidden
          className={cn(
            "text-brand-600 transition-transform",
            open && "rotate-180"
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

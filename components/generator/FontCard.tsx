"use client";

import { useMemo } from "react";
import { useGenerator } from "@/store/generator";
import { useCopy } from "@/hooks/useCopy";
import { getFont, renderFont } from "@/lib/fontLibrary";

type Props = {
  fontKey: string;
  placeholder?: string;
};

export function FontCard({ fontKey, placeholder = "Tên của bạn" }: Props) {
  const input = useGenerator((s) => s.input);
  const copy = useCopy();

  const def = getFont(fontKey);
  const value = useMemo(() => {
    const source = input.trim() ? input : placeholder;
    return renderFont(fontKey, source);
  }, [fontKey, input, placeholder]);

  if (!def) return null;

  return (
    <div className="group flex flex-col rounded-xl border border-[color:var(--border)] bg-white p-3 shadow-sm transition-colors hover:border-brand-500">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="truncate text-xs font-medium text-[color:var(--muted)]" title={def.label}>
          {def.label}
        </span>
        <button
          type="button"
          onClick={() => copy(value, `Đã copy "${def.label}"`)}
          className="inline-flex h-7 shrink-0 items-center rounded-full bg-brand-600 px-3 text-xs font-medium text-white hover:bg-brand-700 transition-colors"
        >
          Copy
        </button>
      </div>
      <div
        className="flex min-h-[60px] items-center rounded-md bg-slate-50 px-3 py-2 text-base text-[color:var(--text)] break-words"
        title={value}
      >
        <span className="line-clamp-3 w-full">{value}</span>
      </div>
    </div>
  );
}

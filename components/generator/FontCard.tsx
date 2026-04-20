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
    <div className="card-dark group flex flex-col rounded-xl p-3">
      <div className="relative z-[1] mb-2 flex items-center justify-between gap-2">
        <span className="truncate text-xs font-medium text-slate-400" title={def.label}>
          {def.label}
        </span>
        <button
          type="button"
          onClick={() => copy(value, `Đã copy "${def.label}"`)}
          className="inline-flex h-7 shrink-0 items-center rounded-full bg-brand-600 px-3 text-xs font-semibold text-white shadow shadow-brand-600/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-500 hover:shadow-md active:scale-95"
        >
          Copy
        </button>
      </div>
      <div
        className="relative z-[1] flex min-h-[60px] items-center rounded-md border border-white/5 bg-[#050817]/60 px-3 py-2 text-base text-white break-words"
        title={value}
      >
        <span className="line-clamp-3 w-full">{value}</span>
      </div>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { FONTS, applyTransform, type FontDef } from "@/lib/fontLibrary";
import { useToast } from "@/store/toast";
import { cn } from "@/lib/cn";

export function TextTool({
  title,
  description,
  fontKeys,
  placeholder = "Nhập nội dung của bạn...",
  defaultInput = "Kitudacbiet",
}: {
  title: string;
  description: string;
  fontKeys: string[];
  placeholder?: string;
  defaultInput?: string;
}) {
  const [input, setInput] = useState(defaultInput);
  const push = useToast((s) => s.push);

  const fonts = useMemo<FontDef[]>(() => {
    return fontKeys
      .map((k) => FONTS[k])
      .filter((f): f is FontDef => Boolean(f));
  }, [fontKeys]);

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      push(`Đã copy: ${label}`, "success");
    } catch {
      push("Không thể copy — hãy copy thủ công", "error");
    }
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[color:var(--text)]">
          {title}
        </h1>
        <p className="text-sm leading-relaxed text-[color:var(--muted)]">
          {description}
        </p>
      </header>

      <div className="rounded-2xl border border-[color:var(--border)] bg-white p-4 shadow-sm sm:p-5">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-[color:var(--text)]">
            Văn bản của bạn
          </span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={placeholder}
            rows={3}
            className="w-full rounded-lg border border-[color:var(--border)] bg-white px-3 py-2 text-base outline-none transition-all duration-200 hover:border-brand-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          />
        </label>
      </div>

      <div className="grid gap-3">
        {fonts.map((f) => {
          const output = applyTransform(f.transform, input || defaultInput);
          return (
            <div
              key={f.key}
              className="group flex flex-col gap-2 rounded-xl border border-[color:var(--border)] bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-500 hover:shadow-md sm:flex-row sm:items-center sm:gap-4"
            >
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold uppercase tracking-wider text-[color:var(--muted)] transition-colors group-hover:text-accent-600">
                  {f.label}
                </div>
                <div className="mt-1 break-words text-lg text-[color:var(--text)]">
                  {output || <span className="text-[color:var(--muted)]">—</span>}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(output, f.label)}
                className={cn(
                  "inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border-2 border-transparent bg-accent-500 px-4 text-sm font-semibold text-white shadow-sm transition-all duration-200",
                  "hover:-translate-y-0.5 hover:border-brand-500 hover:bg-white hover:text-brand-600 hover:shadow-md active:scale-95",
                )}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

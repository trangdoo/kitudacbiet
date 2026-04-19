"use client";

import { useToast } from "@/store/toast";
import { cn } from "@/lib/cn";

const KIND_STYLES: Record<string, string> = {
  info: "bg-white border-[color:var(--border)] text-[color:var(--text)]",
  success: "bg-emerald-600 border-emerald-500 text-white",
  error: "bg-red-600 border-red-500 text-white",
};

export function Toaster() {
  const toasts = useToast((s) => s.toasts);
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            "rounded-lg border px-4 py-2 text-sm shadow-lg",
            "animate-[slideIn_.2s_ease-out]",
            KIND_STYLES[t.kind] ?? KIND_STYLES.info
          )}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}

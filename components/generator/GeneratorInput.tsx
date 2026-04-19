"use client";

import { useGenerator } from "@/store/generator";
import { Textarea } from "@/components/ui/Input";

type Props = {
  placeholder?: string;
  label?: string;
  maxLength?: number;
};

export function GeneratorInput({
  placeholder = "Nhập tên của bạn để tạo ký tự đặc biệt... ✨",
  label = "Nhập tên:",
  maxLength = 100,
}: Props) {
  const input = useGenerator((s) => s.input);
  const setInput = useGenerator((s) => s.setInput);

  return (
    <div className="space-y-2">
      <label htmlFor="generator-input" className="block text-sm font-semibold text-[color:var(--text)]">
        {label}
      </label>
      <Textarea
        id="generator-input"
        value={input}
        onChange={(e) => setInput(e.target.value.slice(0, maxLength))}
        placeholder={placeholder}
        className="min-h-[92px] text-base"
      />
      <div className="flex items-center justify-between text-xs text-[color:var(--muted)]">
        <span>
          {input.length}/{maxLength} ký tự
        </span>
        {input.length > 0 ? (
          <button
            type="button"
            onClick={() => setInput("")}
            className="hover:text-brand-700 transition-colors"
          >
            Xóa
          </button>
        ) : null}
      </div>
    </div>
  );
}

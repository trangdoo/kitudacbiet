"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/cn";

type Character = {
  id: string;
  char: string;
  name: string;
  category: string;
  tags: string[];
  unicode: string;
  popularity: number;
  createdAt: string;
};

function stripAccents(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

function unicodeOf(ch: string): string {
  const cp = ch.codePointAt(0);
  return cp ? `U+${cp.toString(16).toUpperCase().padStart(4, "0")}` : "";
}

export function CharactersAdmin() {
  const [items, setItems] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string>("");
  const [editing, setEditing] = useState<Character | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/characters");
      const data = await res.json();
      setItems(data.items ?? []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refresh();
  }, []);

  const categories = useMemo(() => {
    const map = new Map<string, number>();
    for (const c of items) map.set(c.category, (map.get(c.category) ?? 0) + 1);
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [items]);

  const filtered = useMemo(() => {
    const q = stripAccents(query);
    return items.filter((c) => {
      if (activeCat && c.category !== activeCat) return false;
      if (!q) return true;
      return (
        c.char.includes(query) ||
        stripAccents(c.name).includes(q) ||
        stripAccents(c.category).includes(q) ||
        c.tags.some((t) => stripAccents(t).includes(q)) ||
        c.unicode.toLowerCase().includes(q)
      );
    });
  }, [items, query, activeCat]);

  const handleDelete = async (id: string) => {
    if (!confirm("Xoá ký tự này?")) return;
    const res = await fetch(`/api/admin/characters/${id}`, { method: "DELETE" });
    if (!res.ok) {
      alert("Xoá thất bại");
      return;
    }
    setItems((xs) => xs.filter((x) => x.id !== id));
  };

  const handleSaved = (c: Character) => {
    setItems((xs) => {
      const i = xs.findIndex((x) => x.id === c.id);
      if (i === -1) return [c, ...xs];
      const copy = xs.slice();
      copy[i] = c;
      return copy;
    });
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[color:var(--text)]">
            Quản lý Ký tự
          </h1>
          <p className="text-sm text-[color:var(--muted)]">
            {items.length.toLocaleString("vi-VN")} ký tự trong DB · {categories.length} danh mục
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              id: "",
              char: "",
              name: "",
              category: "",
              tags: [],
              unicode: "",
              popularity: 0,
              createdAt: "",
            })
          }
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md active:scale-95"
        >
          + Thêm ký tự
        </button>
      </header>

      <div className="flex flex-col gap-3 rounded-2xl border border-[color:var(--border)] bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <span
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--muted)]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo ký tự, tên, danh mục, tag, unicode..."
            className="h-10 w-full rounded-lg border border-[color:var(--border)] bg-white pl-9 pr-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
        <select
          value={activeCat}
          onChange={(e) => setActiveCat(e.target.value)}
          aria-label="Lọc danh mục"
          className="h-10 rounded-lg border border-[color:var(--border)] bg-white px-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
        >
          <option value="">Tất cả danh mục</option>
          {categories.map(([name, count]) => (
            <option key={name} value={name}>
              {name} ({count})
            </option>
          ))}
        </select>
        <div className="text-sm text-[color:var(--muted)]">
          Hiển thị {filtered.length.toLocaleString("vi-VN")}
        </div>
      </div>

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="rounded-2xl border border-dashed border-[color:var(--border)] bg-white p-12 text-center text-[color:var(--muted)]">
          Đang tải...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[color:var(--border)] bg-white p-12 text-center">
          <div className="mb-3 text-5xl">✦</div>
          <p className="text-[color:var(--muted)]">
            {items.length === 0
              ? "DB trống. Bấm \"Thêm ký tự\" để thêm đầu tiên."
              : "Không có ký tự nào khớp bộ lọc."}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-[color:var(--muted)]">
                <tr>
                  <th className="px-4 py-3">Ký tự</th>
                  <th className="px-4 py-3">Tên</th>
                  <th className="px-4 py-3">Danh mục</th>
                  <th className="px-4 py-3">Tags</th>
                  <th className="px-4 py-3">Unicode</th>
                  <th className="px-4 py-3">Ưu tiên</th>
                  <th className="px-4 py-3 text-right">
                    <span className="sr-only">Hành động</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[color:var(--border)]">
                {filtered.slice(0, 300).map((c) => (
                  <tr key={c.id} className="transition-colors hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[color:var(--border)] bg-white text-2xl">
                        {c.char}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-[color:var(--text)]">
                      {c.name}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700">
                        {c.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[color:var(--muted)]">
                      {c.tags.join(", ") || "—"}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-[color:var(--muted)]">
                      {c.unicode}
                    </td>
                    <td className="px-4 py-3 text-[color:var(--muted)]">
                      {c.popularity}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditing(c)}
                          className="text-xs font-semibold text-brand-600 transition-colors hover:text-brand-700"
                        >
                          Sửa
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(c.id)}
                          className="text-xs font-semibold text-red-600 transition-colors hover:text-red-700"
                        >
                          Xoá
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length > 300 ? (
              <div className="border-t border-[color:var(--border)] bg-slate-50 px-4 py-3 text-center text-xs text-[color:var(--muted)]">
                Chỉ hiển thị 300 kết quả đầu. Dùng bộ lọc để xem cụ thể hơn.
              </div>
            ) : null}
          </div>
        </div>
      )}

      {editing ? (
        <EditCharacterModal
          initial={editing}
          onClose={() => setEditing(null)}
          onSaved={(c) => {
            handleSaved(c);
            setEditing(null);
          }}
          onError={setError}
        />
      ) : null}
    </div>
  );
}

function EditCharacterModal({
  initial,
  onClose,
  onSaved,
  onError,
}: {
  initial: Character;
  onClose: () => void;
  onSaved: (c: Character) => void;
  onError: (msg: string | null) => void;
}) {
  const isNew = !initial.id;
  const [char, setChar] = useState(initial.char);
  const [name, setName] = useState(initial.name);
  const [category, setCategory] = useState(initial.category);
  const [tagsStr, setTagsStr] = useState(initial.tags.join(", "));
  const [popularity, setPopularity] = useState(initial.popularity);
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const derivedUnicode = char ? unicodeOf(char) : initial.unicode;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!char.trim()) {
      setLocalError("Phải nhập ít nhất 1 ký tự");
      return;
    }
    setLoading(true);
    setLocalError(null);
    onError(null);
    try {
      const payload = {
        char,
        name: name || char,
        category: category || "misc",
        tags: tagsStr
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        unicode: derivedUnicode,
        popularity,
      };
      const url = isNew
        ? "/api/admin/characters"
        : `/api/admin/characters/${initial.id}`;
      const method = isNew ? "POST" : "PATCH";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || "Lưu thất bại");
      }
      const data = await res.json();
      onSaved(data.character);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : "Lưu thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[color:var(--text)]">
              {isNew ? "Thêm ký tự mới" : "Sửa ký tự"}
            </h2>
            <p className="text-sm text-[color:var(--muted)]">
              {isNew
                ? "Nhập thông tin cho ký tự mới."
                : `Đang chỉnh: ${initial.unicode}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-8 w-8 items-center justify-center rounded-md text-[color:var(--muted)] hover:bg-slate-100 hover:text-[color:var(--text)]"
          >
            ✕
          </button>
        </div>

        {localError ? (
          <div className="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {localError}
          </div>
        ) : null}

        <form onSubmit={onSubmit} className="space-y-3">
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-[color:var(--text)]">Ký tự *</span>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={char}
                onChange={(e) => setChar(e.target.value)}
                required
                maxLength={10}
                placeholder="★"
                className="h-10 w-24 rounded-lg border border-[color:var(--border)] bg-white px-3 text-center text-2xl outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
              />
              <span className="font-mono text-xs text-[color:var(--muted)]">
                {derivedUnicode}
              </span>
            </div>
          </label>

          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-[color:var(--text)]">Tên hiển thị</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ví dụ: Ngôi sao đen"
              className="h-10 rounded-lg border border-[color:var(--border)] bg-white px-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-[color:var(--text)]">Danh mục</span>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="symbols / hearts / arrows..."
              className="h-10 rounded-lg border border-[color:var(--border)] bg-white px-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-[color:var(--text)]">Tags (cách nhau bằng dấu phẩy)</span>
            <input
              type="text"
              value={tagsStr}
              onChange={(e) => setTagsStr(e.target.value)}
              placeholder="sao, star, decoration"
              className="h-10 rounded-lg border border-[color:var(--border)] bg-white px-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-[color:var(--text)]">Ưu tiên (popularity)</span>
            <input
              type="number"
              value={popularity}
              onChange={(e) => setPopularity(Number(e.target.value))}
              className="h-10 rounded-lg border border-[color:var(--border)] bg-white px-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
            <span className="text-xs text-[color:var(--muted)]">
              Số lớn = xuất hiện trước khi sắp xếp theo độ phổ biến.
            </span>
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 items-center rounded-lg border border-[color:var(--border)] bg-white px-4 text-sm font-medium text-[color:var(--muted)] transition-colors hover:border-red-400 hover:text-red-600"
            >
              Huỷ
            </button>
            <button
              type="submit"
              disabled={loading}
              className={cn(
                "inline-flex h-10 items-center rounded-lg bg-brand-600 px-5 text-sm font-semibold text-white shadow-sm transition-all duration-200",
                "hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md active:scale-95",
                "disabled:cursor-not-allowed disabled:opacity-60",
              )}
            >
              {loading ? "Đang lưu..." : isNew ? "Thêm" : "Lưu"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

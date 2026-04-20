"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

export type PostFormValues = {
  id?: string;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  excerpt: string;
  thumbnail: string;
  content: string;
  seoTitle: string;
  seoDescription: string;
};

export function PostForm({ initial }: { initial?: Partial<PostFormValues> }) {
  const router = useRouter();
  const isEdit = Boolean(initial?.id);

  const [values, setValues] = useState<PostFormValues>({
    id: initial?.id,
    title: initial?.title ?? "",
    slug: initial?.slug ?? "",
    category: initial?.category ?? "Mẹo đặt tên",
    tags: initial?.tags ?? [],
    excerpt: initial?.excerpt ?? "",
    thumbnail: initial?.thumbnail ?? "",
    content: initial?.content ?? "",
    seoTitle: initial?.seoTitle ?? "",
    seoDescription: initial?.seoDescription ?? "",
  });
  const [tagInput, setTagInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = <K extends keyof PostFormValues>(k: K, v: PostFormValues[K]) =>
    setValues((s) => ({ ...s, [k]: v }));

  const addTag = () => {
    const t = tagInput.trim();
    if (!t) return;
    if (!values.tags.includes(t)) set("tags", [...values.tags, t]);
    setTagInput("");
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!values.title.trim()) {
      setError("Tiêu đề không được để trống");
      return;
    }
    setLoading(true);
    try {
      const url = isEdit ? `/api/admin/posts/${values.id}` : "/api/admin/posts";
      const method = isEdit ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || "Lưu thất bại");
      }
      router.push("/admin/posts");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lưu thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[color:var(--text)]">
            {isEdit ? "Sửa bài viết" : "Viết bài mới"}
          </h1>
          <p className="text-sm text-[color:var(--muted)]">
            Nhập thông tin và nội dung HTML cho bài viết.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin/posts"
            className="inline-flex h-10 items-center rounded-lg border border-[color:var(--border)] bg-white px-4 text-sm font-medium text-[color:var(--muted)] transition-colors hover:border-red-400 hover:text-red-600"
          >
            Huỷ
          </Link>
          <button
            type="submit"
            disabled={loading}
            className={cn(
              "inline-flex h-10 items-center rounded-lg bg-brand-600 px-5 text-sm font-semibold text-white shadow-sm transition-all duration-200",
              "hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md active:scale-95",
              "disabled:cursor-not-allowed disabled:opacity-60",
            )}
          >
            {loading ? "Đang lưu..." : isEdit ? "Lưu thay đổi" : "Đăng bài"}
          </button>
        </div>
      </header>

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main column */}
        <div className="space-y-4">
          <Card>
            <Label>Tiêu đề *</Label>
            <input
              type="text"
              value={values.title}
              onChange={(e) => set("title", e.target.value)}
              required
              placeholder="Nhập tiêu đề bài viết..."
              className={inputCls}
            />
          </Card>

          <Card>
            <Label>Slug (URL)</Label>
            <input
              type="text"
              value={values.slug}
              onChange={(e) => set("slug", e.target.value)}
              placeholder="tu-dong-tao-tu-tieu-de-neu-de-trong"
              className={inputCls}
            />
            <p className="mt-1 text-xs text-[color:var(--muted)]">
              Để trống để tự tạo từ tiêu đề. URL:{" "}
              <code className="rounded bg-slate-100 px-1">/blog/{values.slug || "…"}</code>
            </p>
          </Card>

          <Card>
            <Label>Mô tả ngắn (excerpt)</Label>
            <textarea
              value={values.excerpt}
              onChange={(e) => set("excerpt", e.target.value)}
              rows={3}
              placeholder="Đoạn tóm tắt hiển thị ở card blog..."
              className={textareaCls}
            />
          </Card>

          <Card>
            <Label>Nội dung HTML *</Label>
            <textarea
              value={values.content}
              onChange={(e) => set("content", e.target.value)}
              rows={18}
              placeholder={"<h2>Heading</h2>\n<p>Nội dung đoạn văn...</p>\n<ul>\n  <li>Điểm 1</li>\n  <li>Điểm 2</li>\n</ul>"}
              className={cn(textareaCls, "font-mono text-xs")}
            />
            <p className="mt-1 text-xs text-[color:var(--muted)]">
              Dùng HTML: <code>&lt;h2&gt;</code>, <code>&lt;p&gt;</code>,{" "}
              <code>&lt;ul&gt;</code>, <code>&lt;a&gt;</code>,{" "}
              <code>&lt;img&gt;</code>, <code>&lt;blockquote&gt;</code>,{" "}
              <code>&lt;code&gt;</code>…
            </p>
          </Card>
        </div>

        {/* Sidebar column */}
        <div className="space-y-4">
          <Card>
            <Label>Danh mục</Label>
            <input
              type="text"
              value={values.category}
              onChange={(e) => set("category", e.target.value)}
              list="cat-options"
              className={inputCls}
            />
            <datalist id="cat-options">
              <option value="Mẹo đặt tên" />
              <option value="Hướng dẫn" />
              <option value="Xu hướng" />
            </datalist>
          </Card>

          <Card>
            <Label>Ảnh thumbnail (URL)</Label>
            <input
              type="url"
              value={values.thumbnail}
              onChange={(e) => set("thumbnail", e.target.value)}
              placeholder="https://..."
              className={inputCls}
            />
            {values.thumbnail ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={values.thumbnail}
                alt="Preview"
                className="mt-2 aspect-[16/10] w-full rounded-lg border border-[color:var(--border)] object-cover"
              />
            ) : null}
          </Card>

          <Card>
            <Label>Tags</Label>
            <div className="flex gap-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag();
                  }
                }}
                placeholder="Nhập tag, Enter..."
                className={cn(inputCls, "flex-1")}
              />
              <button
                type="button"
                onClick={addTag}
                className="h-10 shrink-0 rounded-lg border border-[color:var(--border)] bg-white px-3 text-sm font-medium hover:border-brand-500 hover:text-brand-600"
              >
                Thêm
              </button>
            </div>
            {values.tags.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {values.tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs text-brand-700"
                  >
                    {t}
                    <button
                      type="button"
                      onClick={() =>
                        set("tags", values.tags.filter((x) => x !== t))
                      }
                      className="hover:text-red-600"
                      aria-label={`Xoá tag ${t}`}
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
            ) : null}
          </Card>

          <Card>
            <Label>SEO</Label>
            <input
              type="text"
              value={values.seoTitle}
              onChange={(e) => set("seoTitle", e.target.value)}
              placeholder="SEO title (trống = dùng tiêu đề)"
              className={cn(inputCls, "mb-2")}
            />
            <textarea
              value={values.seoDescription}
              onChange={(e) => set("seoDescription", e.target.value)}
              rows={2}
              placeholder="SEO description (meta description)"
              className={textareaCls}
            />
          </Card>
        </div>
      </div>
    </form>
  );
}

const inputCls =
  "h-10 w-full rounded-lg border border-[color:var(--border)] bg-white px-3 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

const textareaCls =
  "w-full rounded-lg border border-[color:var(--border)] bg-white px-3 py-2 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[color:var(--border)] bg-white p-4 shadow-sm">
      {children}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text)]">
      {children}
    </label>
  );
}

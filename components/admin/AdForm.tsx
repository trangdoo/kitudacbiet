"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/cn";

export type AdFormValues = {
  id?: string;
  title: string;
  type: "image" | "script" | "html";
  imageUrl: string;
  link: string;
  script: string;
  html: string;
  isActive: boolean;
  startDate: string; // YYYY-MM-DD
  endDate: string;
  priority: number;
  slotIds: string[];
};

type Slot = { id: string; name: string; description: string };

export function AdForm({ initial }: { initial?: Partial<AdFormValues> }) {
  const router = useRouter();
  const isEdit = Boolean(initial?.id);

  const [values, setValues] = useState<AdFormValues>({
    id: initial?.id,
    title: initial?.title ?? "",
    type: (initial?.type as AdFormValues["type"]) ?? "image",
    imageUrl: initial?.imageUrl ?? "",
    link: initial?.link ?? "",
    script: initial?.script ?? "",
    html: initial?.html ?? "",
    isActive: initial?.isActive ?? true,
    startDate: initial?.startDate ?? "",
    endDate: initial?.endDate ?? "",
    priority: initial?.priority ?? 0,
    slotIds: initial?.slotIds ?? [],
  });
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/slots")
      .then((r) => r.json())
      .then((d) => setSlots(d.items ?? []))
      .catch(() => setSlots([]));
  }, []);

  const set = <K extends keyof AdFormValues>(k: K, v: AdFormValues[K]) =>
    setValues((s) => ({ ...s, [k]: v }));

  const toggleSlot = (id: string) => {
    set(
      "slotIds",
      values.slotIds.includes(id)
        ? values.slotIds.filter((x) => x !== id)
        : [...values.slotIds, id],
    );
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
      const url = isEdit ? `/api/admin/ads/${values.id}` : "/api/admin/ads";
      const method = isEdit ? "PATCH" : "POST";
      const payload = {
        ...values,
        startDate: values.startDate || null,
        endDate: values.endDate || null,
      };
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || "Lưu thất bại");
      }
      router.push("/admin/ads");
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
            {isEdit ? "Sửa quảng cáo" : "Tạo quảng cáo mới"}
          </h1>
          <p className="text-sm text-[color:var(--muted)]">
            Chọn loại (ảnh/script/HTML), gán vào slot và đặt lịch chạy.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin/ads"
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
            {loading ? "Đang lưu..." : isEdit ? "Lưu thay đổi" : "Tạo"}
          </button>
        </div>
      </header>

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <Card>
            <Label>Tiêu đề *</Label>
            <input
              type="text"
              value={values.title}
              onChange={(e) => set("title", e.target.value)}
              required
              placeholder="Tên quảng cáo (nội bộ)..."
              className={inputCls}
            />
          </Card>

          <Card>
            <Label>Loại quảng cáo</Label>
            <div className="flex flex-wrap gap-2">
              {(["image", "script", "html"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => set("type", t)}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 text-sm font-medium transition-all",
                    values.type === t
                      ? "border-brand-600 bg-brand-50 text-brand-700"
                      : "border-[color:var(--border)] bg-white text-[color:var(--muted)] hover:border-brand-400",
                  )}
                >
                  {t === "image" ? "Hình ảnh" : t === "script" ? "Script" : "HTML"}
                </button>
              ))}
            </div>
          </Card>

          {values.type === "image" ? (
            <>
              <Card>
                <Label>URL ảnh</Label>
                <input
                  type="url"
                  value={values.imageUrl}
                  onChange={(e) => set("imageUrl", e.target.value)}
                  placeholder="https://..."
                  className={inputCls}
                />
                {values.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={values.imageUrl}
                    alt="Preview"
                    className="mt-2 max-h-48 rounded-lg border border-[color:var(--border)] object-contain"
                  />
                ) : null}
              </Card>
              <Card>
                <Label>Link khi click</Label>
                <input
                  type="url"
                  value={values.link}
                  onChange={(e) => set("link", e.target.value)}
                  placeholder="https://..."
                  className={inputCls}
                />
              </Card>
            </>
          ) : null}

          {values.type === "script" ? (
            <Card>
              <Label>Script (AdSense / bên thứ 3)</Label>
              <textarea
                value={values.script}
                onChange={(e) => set("script", e.target.value)}
                rows={10}
                placeholder={"<script async src=...></script>"}
                className={cn(textareaCls, "font-mono text-xs")}
              />
              <p className="mt-1 text-xs text-[color:var(--muted)]">
                Tối đa 5.000 ký tự. Chỉ admin tin cậy mới nên chèn script.
              </p>
            </Card>
          ) : null}

          {values.type === "html" ? (
            <Card>
              <Label>HTML tuỳ chỉnh</Label>
              <textarea
                value={values.html}
                onChange={(e) => set("html", e.target.value)}
                rows={10}
                placeholder={"<div>...</div>"}
                className={cn(textareaCls, "font-mono text-xs")}
              />
              <p className="mt-1 text-xs text-[color:var(--muted)]">
                Tối đa 5.000 ký tự. HTML sẽ được sanitize trước khi hiển thị.
              </p>
            </Card>
          ) : null}
        </div>

        <div className="space-y-4">
          <Card>
            <Label>Trạng thái</Label>
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={values.isActive}
                onChange={(e) => set("isActive", e.target.checked)}
                className="h-4 w-4 accent-brand-600"
              />
              <span className="text-sm">
                {values.isActive ? "Đang chạy" : "Đã tắt"}
              </span>
            </label>
          </Card>

          <Card>
            <Label>Gán vào vị trí (slot)</Label>
            {slots.length === 0 ? (
              <p className="text-xs text-[color:var(--muted)]">
                Chưa có slot nào. Chạy seed để tạo HEADER/SIDEBAR/FOOTER/IN_POST.
              </p>
            ) : (
              <div className="space-y-1.5">
                {slots.map((s) => (
                  <label
                    key={s.id}
                    className="flex cursor-pointer items-start gap-2 rounded-md p-1 hover:bg-slate-50"
                  >
                    <input
                      type="checkbox"
                      checked={values.slotIds.includes(s.id)}
                      onChange={() => toggleSlot(s.id)}
                      className="mt-0.5 h-4 w-4 accent-brand-600"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[color:var(--text)]">
                        {s.name}
                      </div>
                      <div className="text-xs text-[color:var(--muted)]">
                        {s.description}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            )}
          </Card>

          <Card>
            <Label>Lịch chạy</Label>
            <div className="space-y-2">
              <label className="block">
                <div className="mb-1 text-xs text-[color:var(--muted)]">Bắt đầu</div>
                <input
                  type="date"
                  value={values.startDate}
                  onChange={(e) => set("startDate", e.target.value)}
                  aria-label="Ngày bắt đầu"
                  className={inputCls}
                />
              </label>
              <label className="block">
                <div className="mb-1 text-xs text-[color:var(--muted)]">Kết thúc</div>
                <input
                  type="date"
                  value={values.endDate}
                  onChange={(e) => set("endDate", e.target.value)}
                  aria-label="Ngày kết thúc"
                  className={inputCls}
                />
              </label>
            </div>
            <p className="mt-1 text-xs text-[color:var(--muted)]">
              Bỏ trống = không giới hạn.
            </p>
          </Card>

          <Card>
            <Label>Ưu tiên</Label>
            <input
              type="number"
              value={values.priority}
              onChange={(e) => set("priority", Number(e.target.value))}
              aria-label="Ưu tiên"
              placeholder="0"
              className={inputCls}
            />
            <p className="mt-1 text-xs text-[color:var(--muted)]">
              Số lớn = hiển thị trước khi nhiều quảng cáo cùng slot.
            </p>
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

import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { DeleteAdButton } from "@/components/admin/DeleteAdButton";

export const metadata = { title: "Quản lý Quảng cáo — Admin" };
export const dynamic = "force-dynamic";

async function getAds() {
  try {
    return await prisma.ad.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        stats: true,
        placements: { include: { slot: true } },
      },
    });
  } catch {
    return [];
  }
}

function formatDate(d: Date | null | undefined) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("vi-VN");
}

const TYPE_LABEL: Record<string, string> = {
  image: "Hình ảnh",
  script: "Script",
  html: "HTML",
};

export default async function AdminAdsPage() {
  const ads = await getAds();

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[color:var(--text)]">
            Quản lý Quảng cáo
          </h1>
          <p className="text-sm text-[color:var(--muted)]">
            {ads.length.toLocaleString("vi-VN")} quảng cáo — gán vào slot, đặt
            lịch, theo dõi views/clicks.
          </p>
        </div>
        <Link
          href="/admin/ads/new"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md active:scale-95"
        >
          + Tạo quảng cáo
        </Link>
      </header>

      {ads.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[color:var(--border)] bg-white p-12 text-center">
          <div className="mb-3 text-5xl">📢</div>
          <p className="mb-4 text-[color:var(--muted)]">Chưa có quảng cáo nào.</p>
          <Link
            href="/admin/ads/new"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-brand-600 px-4 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Tạo quảng cáo đầu tiên
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-[color:var(--muted)]">
                <tr>
                  <th className="px-4 py-3">Quảng cáo</th>
                  <th className="px-4 py-3">Loại</th>
                  <th className="px-4 py-3">Vị trí</th>
                  <th className="px-4 py-3">Hiệu lực</th>
                  <th className="px-4 py-3">Thống kê</th>
                  <th className="px-4 py-3">Trạng thái</th>
                  <th className="px-4 py-3 text-right">
                    <span className="sr-only">Hành động</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[color:var(--border)]">
                {ads.map((ad) => (
                  <tr key={ad.id} className="transition-colors hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {ad.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={ad.imageUrl}
                            alt=""
                            className="h-12 w-16 shrink-0 rounded-md object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-md bg-slate-100 text-lg">
                            📢
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="line-clamp-1 font-medium text-[color:var(--text)]">
                            {ad.title}
                          </div>
                          <div className="text-xs text-[color:var(--muted)]">
                            Ưu tiên: {ad.priority}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                        {TYPE_LABEL[ad.type] ?? ad.type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {ad.placements.length === 0 ? (
                        <span className="text-xs text-[color:var(--muted)]">—</span>
                      ) : (
                        <div className="flex flex-wrap gap-1">
                          {ad.placements.map((pl) => (
                            <span
                              key={pl.id}
                              className="inline-flex items-center rounded bg-brand-50 px-1.5 py-0.5 text-xs font-medium text-brand-700"
                            >
                              {pl.slot.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-[color:var(--muted)]">
                      {formatDate(ad.startDate)} → {formatDate(ad.endDate)}
                    </td>
                    <td className="px-4 py-3 text-xs text-[color:var(--muted)]">
                      👁 {ad.stats?.views ?? 0} · 🖱 {ad.stats?.clicks ?? 0}
                    </td>
                    <td className="px-4 py-3">
                      {ad.isActive ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Đang chạy
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                          <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                          Tắt
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/ads/${ad.id}`}
                          className="text-xs font-semibold text-brand-600 transition-colors hover:text-brand-700"
                        >
                          Sửa
                        </Link>
                        <DeleteAdButton id={ad.id} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

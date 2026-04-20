import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Dashboard — Admin" };
export const dynamic = "force-dynamic";

async function getStats() {
  try {
    const [postCount, activeAds, totalAds, characterCount, slotCount, recentPosts] =
      await Promise.all([
        prisma.post.count(),
        prisma.ad.count({ where: { isActive: true } }),
        prisma.ad.count(),
        prisma.character.count(),
        prisma.adSlot.count(),
        prisma.post.findMany({
          orderBy: { createdAt: "desc" },
          take: 5,
          select: {
            id: true,
            title: true,
            slug: true,
            category: true,
            createdAt: true,
          },
        }),
      ]);
    return { postCount, activeAds, totalAds, characterCount, slotCount, recentPosts };
  } catch {
    return {
      postCount: 0,
      activeAds: 0,
      totalAds: 0,
      characterCount: 0,
      slotCount: 0,
      recentPosts: [] as {
        id: string;
        title: string;
        slug: string;
        category: string;
        createdAt: Date;
      }[],
    };
  }
}

export default async function AdminDashboardPage() {
  const stats = await getStats();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[color:var(--text)]">Dashboard</h1>
        <p className="text-sm text-[color:var(--muted)]">
          Tổng quan số liệu và hoạt động gần đây.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Bài viết"
          value={stats.postCount}
          href="/admin/posts"
          color="brand"
          icon="📝"
        />
        <StatCard
          label="Quảng cáo đang chạy"
          value={`${stats.activeAds}/${stats.totalAds}`}
          href="/admin/ads"
          color="accent"
          icon="📢"
        />
        <StatCard
          label="Ký tự trong kho"
          value={stats.characterCount}
          href="/admin/characters"
          color="emerald"
          icon="✦"
        />
        <StatCard
          label="Vị trí quảng cáo"
          value={stats.slotCount}
          href="/admin/ads"
          color="slate"
          icon="🎯"
        />
      </div>

      <section className="rounded-2xl border border-[color:var(--border)] bg-white p-5 shadow-sm">
        <header className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[color:var(--text)]">
            Bài viết gần đây
          </h2>
          <Link
            href="/admin/posts"
            className="text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            Xem tất cả →
          </Link>
        </header>

        {stats.recentPosts.length === 0 ? (
          <p className="py-6 text-center text-sm text-[color:var(--muted)]">
            Chưa có bài viết nào. Tạo bài đầu tiên{" "}
            <Link
              href="/admin/posts/new"
              className="font-medium text-brand-600 hover:text-brand-700"
            >
              tại đây
            </Link>
            .
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-sm">
              <thead>
                <tr className="text-left text-xs font-semibold uppercase tracking-wider text-[color:var(--muted)]">
                  <th className="pb-3">Tiêu đề</th>
                  <th className="pb-3">Danh mục</th>
                  <th className="pb-3">Ngày tạo</th>
                  <th className="pb-3">
                    <span className="sr-only">Hành động</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[color:var(--border)]">
                {stats.recentPosts.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-slate-50">
                    <td className="py-3 pr-3">
                      <div className="line-clamp-1 font-medium text-[color:var(--text)]">
                        {p.title}
                      </div>
                    </td>
                    <td className="py-3 pr-3 text-[color:var(--muted)]">
                      {p.category}
                    </td>
                    <td className="py-3 pr-3 text-[color:var(--muted)]">
                      {new Date(p.createdAt).toLocaleDateString("vi-VN")}
                    </td>
                    <td className="py-3 text-right">
                      <Link
                        href={`/admin/posts/${p.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
                      >
                        Sửa →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-[color:var(--border)] bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-[color:var(--text)]">
          Hành động nhanh
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <QuickLink
            href="/admin/posts/new"
            title="Viết bài mới"
            desc="Tạo bài blog với editor HTML đầy đủ."
            icon="✍️"
          />
          <QuickLink
            href="/admin/ads/new"
            title="Tạo quảng cáo"
            desc="Gán vào slot, chọn thời gian chạy."
            icon="📢"
          />
          <QuickLink
            href="/"
            title="Xem website"
            desc="Kiểm tra hiển thị ở trang công khai."
            icon="🌐"
          />
        </div>
      </section>
    </div>
  );
}

const COLOR_MAP = {
  brand: "from-brand-500 to-brand-700 shadow-brand-500/30",
  accent: "from-accent-500 to-accent-700 shadow-accent-500/30",
  emerald: "from-emerald-500 to-emerald-700 shadow-emerald-500/30",
  slate: "from-slate-500 to-slate-700 shadow-slate-500/30",
} as const;

function StatCard({
  label,
  value,
  href,
  icon,
  color,
}: {
  label: string;
  value: number | string;
  href: string;
  icon: string;
  color: keyof typeof COLOR_MAP;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-4 rounded-2xl border border-[color:var(--border)] bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
    >
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-xl text-white shadow ${COLOR_MAP[color]}`}
      >
        {icon}
      </span>
      <div className="min-w-0">
        <div className="text-xs font-semibold uppercase tracking-wider text-[color:var(--muted)]">
          {label}
        </div>
        <div className="mt-0.5 text-2xl font-extrabold text-[color:var(--text)] group-hover:text-brand-700">
          {value}
        </div>
      </div>
    </Link>
  );
}

function QuickLink({
  href,
  title,
  desc,
  icon,
}: {
  href: string;
  title: string;
  desc: string;
  icon: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-start gap-3 rounded-xl border border-[color:var(--border)] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-400 hover:bg-accent-50/40"
    >
      <span className="text-2xl" aria-hidden>
        {icon}
      </span>
      <div>
        <div className="font-semibold text-[color:var(--text)] group-hover:text-accent-600">
          {title}
        </div>
        <div className="text-sm text-[color:var(--muted)]">{desc}</div>
      </div>
    </Link>
  );
}

import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { DeletePostButton } from "@/components/admin/DeletePostButton";

export const metadata = { title: "Quản lý Bài viết — Admin" };
export const dynamic = "force-dynamic";

async function getPosts() {
  try {
    return await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        category: true,
        thumbnail: true,
        tags: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  } catch {
    return [];
  }
}

export default async function AdminPostsPage() {
  const posts = await getPosts();

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[color:var(--text)]">
            Quản lý Bài viết
          </h1>
          <p className="text-sm text-[color:var(--muted)]">
            {posts.length.toLocaleString("vi-VN")} bài viết — chỉnh sửa, thêm
            mới, xoá.
          </p>
        </div>
        <Link
          href="/admin/posts/new"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md active:scale-95"
        >
          + Viết bài mới
        </Link>
      </header>

      {posts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[color:var(--border)] bg-white p-12 text-center">
          <div className="mb-3 text-5xl">📝</div>
          <p className="mb-4 text-[color:var(--muted)]">Chưa có bài viết nào.</p>
          <Link
            href="/admin/posts/new"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-brand-600 px-4 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Tạo bài đầu tiên
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-[color:var(--muted)]">
                <tr>
                  <th className="px-4 py-3">Bài viết</th>
                  <th className="px-4 py-3">Danh mục</th>
                  <th className="px-4 py-3">Ngày tạo</th>
                  <th className="px-4 py-3">Cập nhật</th>
                  <th className="px-4 py-3 text-right">
                    <span className="sr-only">Hành động</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[color:var(--border)]">
                {posts.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {p.thumbnail ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={p.thumbnail}
                            alt=""
                            className="h-12 w-16 shrink-0 rounded-md object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-md bg-slate-100 text-lg">
                            📰
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="line-clamp-1 font-medium text-[color:var(--text)]">
                            {p.title}
                          </div>
                          <div className="line-clamp-1 text-xs text-[color:var(--muted)]">
                            /{p.slug}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700">
                        {p.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[color:var(--muted)]">
                      {new Date(p.createdAt).toLocaleDateString("vi-VN")}
                    </td>
                    <td className="px-4 py-3 text-[color:var(--muted)]">
                      {new Date(p.updatedAt).toLocaleDateString("vi-VN")}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/blog/${p.slug}`}
                          target="_blank"
                          className="text-xs font-semibold text-[color:var(--muted)] transition-colors hover:text-brand-700"
                        >
                          Xem
                        </Link>
                        <Link
                          href={`/admin/posts/${p.id}`}
                          className="text-xs font-semibold text-brand-600 transition-colors hover:text-brand-700"
                        >
                          Sửa
                        </Link>
                        <DeletePostButton id={p.id} />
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

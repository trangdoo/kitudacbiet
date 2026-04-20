import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { BlogCard } from "@/components/blog/BlogCard";
import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/cn";

export const metadata = {
  title: "Blog & Mẹo — kitudacbiet.tv",
  description:
    "Tin tức & mẹo đặt tên game, tạo ký tự đặc biệt, ứng dụng font Unicode trên game và mạng xã hội.",
};

export const revalidate = 120;

async function getPosts(category?: string) {
  try {
    const where = category ? { category } : {};
    const [items, categories] = await Promise.all([
      prisma.post.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: 30,
        select: {
          id: true,
          slug: true,
          title: true,
          excerpt: true,
          thumbnail: true,
          category: true,
          createdAt: true,
        },
      }),
      prisma.post.groupBy({
        by: ["category"],
        _count: { _all: true },
        orderBy: { _count: { category: "desc" } },
      }),
    ]);
    return { items, categories };
  } catch {
    return { items: [], categories: [] as { category: string; _count: { _all: number } }[] };
  }
}

export default async function BlogListPage({
  searchParams,
}: {
  searchParams?: { category?: string };
}) {
  const activeCat = searchParams?.category;
  const { items, categories } = await getPosts(activeCat);

  return (
    <Container className="py-8 sm:py-12 space-y-10">
      <header className="mx-auto max-w-3xl space-y-3 text-center">
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[color:var(--text)]">
          Tin tức &amp; bài viết mới nhất
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[color:var(--muted)]">
          Mẹo đặt tên game, hướng dẫn dùng ký tự đặc biệt, cập nhật font Unicode
          mới — tổng hợp tại đây.
        </p>
      </header>

      {categories.length > 0 ? (
        <nav className="flex flex-wrap justify-center gap-2">
          <CategoryPill href="/blog" label="Tất cả" active={!activeCat} />
          {categories.map((c) => (
            <CategoryPill
              key={c.category}
              href={`/blog?category=${encodeURIComponent(c.category)}`}
              label={c.category}
              count={c._count._all}
              active={activeCat === c.category}
            />
          ))}
        </nav>
      ) : null}

      {items.length === 0 ? (
        <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-[color:var(--border)] bg-white p-12 text-center">
          <div className="mb-3 text-5xl">📝</div>
          <h2 className="mb-2 text-lg font-bold text-[color:var(--text)]">
            Chưa có bài viết nào
          </h2>
          <p className="text-sm text-[color:var(--muted)]">
            Đội ngũ đang biên soạn — quay lại sau nhé!
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </Container>
  );
}

function CategoryPill({
  href,
  label,
  count,
  active,
}: {
  href: string;
  label: string;
  count?: number;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all duration-200 active:scale-95",
        active
          ? "border-accent-500 bg-accent-500 text-white shadow-sm shadow-accent-500/30"
          : "border-[color:var(--border)] bg-white text-[color:var(--muted)] hover:-translate-y-0.5 hover:border-accent-500 hover:text-accent-600 hover:shadow-sm",
      )}
    >
      <span>{label}</span>
      {count != null ? (
        <span
          className={cn(
            "rounded-full px-1.5 py-px text-xs",
            active ? "bg-white/20 text-white" : "bg-slate-100 text-[color:var(--muted)]",
          )}
        >
          {count}
        </span>
      ) : null}
    </Link>
  );
}

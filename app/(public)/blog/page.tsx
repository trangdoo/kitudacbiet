import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { BlogCard } from "@/components/blog/BlogCard";
import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/cn";

const MONTH_LABEL = [
  "Th1", "Th2", "Th3", "Th4", "Th5", "Th6",
  "Th7", "Th8", "Th9", "Th10", "Th11", "Th12",
];

export const metadata = {
  title: "Blog & Mẹo - kitudacbiet.tv",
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
        <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-[color:var(--border)] bg-[color:var(--panel)] p-12 text-center">
          <div className="mb-3 text-5xl">📝</div>
          <h2 className="mb-2 text-lg font-bold text-[color:var(--text)]">
            Chưa có bài viết nào
          </h2>
          <p className="text-sm text-[color:var(--muted)]">
            Đội ngũ đang biên soạn — quay lại sau nhé!
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {!activeCat && items[0] ? <FeaturedHero post={items[0]} /> : null}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(activeCat ? items : items.slice(1)).map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      )}
    </Container>
  );
}

type FeaturedPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  thumbnail: string | null;
  category: string;
  createdAt: Date;
};

function FeaturedHero({ post }: { post: FeaturedPost }) {
  const d = new Date(post.createdAt);
  const dateLabel = `${d.getDate().toString().padStart(2, "0")} ${MONTH_LABEL[d.getMonth()]} ${d.getFullYear()}`;

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="card-dark group relative block overflow-hidden rounded-3xl"
    >
      <div className="relative z-[1] grid gap-0 md:grid-cols-[1.1fr_1fr]">
        <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[color:var(--panel-alt)] via-[color:var(--panel)] to-[color:var(--panel-alt)] md:aspect-auto">
          {post.thumbnail ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.thumbnail}
              alt={post.title}
              className="h-full w-full object-contain p-8 transition-transform duration-500 group-hover:scale-105 sm:p-12"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-7xl">📰</div>
          )}
          <span
            aria-hidden
            className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl"
          />
        </div>

        <div className="flex flex-col justify-center gap-4 p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm shadow-accent-500/40">
              <span aria-hidden>✦</span> Bài viết nổi bật
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--border)] bg-[color:var(--panel-alt)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-300">
              {post.category}
            </span>
            <span className="text-xs text-[color:var(--muted)]">{dateLabel}</span>
          </div>

          <h2 className="text-2xl font-bold leading-tight tracking-tight text-white transition-colors group-hover:text-accent-300 sm:text-4xl">
            {post.title}
          </h2>

          <p className="line-clamp-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {post.excerpt}
          </p>

          <span className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-lg bg-gradient-to-r from-accent-500 to-accent-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-accent-500/30 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:gap-2.5 group-hover:shadow-lg group-hover:shadow-accent-500/40">
            Đọc ngay
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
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
          : "border-[color:var(--border)] bg-[color:var(--panel-alt)] text-[color:var(--text)] hover:-translate-y-0.5 hover:border-accent-500 hover:text-accent-300 hover:shadow-sm",
      )}
    >
      <span>{label}</span>
      {count != null ? (
        <span
          className={cn(
            "rounded-full px-1.5 py-px text-xs",
            active ? "bg-white/20 text-white" : "bg-[color:var(--panel)] text-[color:var(--muted)]",
          )}
        >
          {count}
        </span>
      ) : null}
    </Link>
  );
}

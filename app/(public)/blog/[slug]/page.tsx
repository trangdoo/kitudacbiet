import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { BlogCard } from "@/components/blog/BlogCard";
import { prisma } from "@/lib/prisma";

export const revalidate = 120;

async function getPost(slug: string) {
  try {
    const post = await prisma.post.findUnique({ where: { slug } });
    if (!post) return null;
    const related = await prisma.post.findMany({
      where: { category: post.category, NOT: { id: post.id } },
      take: 3,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        slug: true,
        title: true,
        excerpt: true,
        thumbnail: true,
        category: true,
        createdAt: true,
      },
    });
    return { post, related };
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const data = await getPost(params.slug);
  if (!data) return { title: "Không tìm thấy bài viết" };
  const { post } = data;
  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      images: post.thumbnail ? [post.thumbnail] : undefined,
    },
  };
}

const MONTH_LABEL = [
  "Th1", "Th2", "Th3", "Th4", "Th5", "Th6",
  "Th7", "Th8", "Th9", "Th10", "Th11", "Th12",
];

export default async function BlogDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const data = await getPost(params.slug);
  if (!data) notFound();
  const { post, related } = data;

  const d = new Date(post.createdAt);
  const dateLabel = `${d.getDate().toString().padStart(2, "0")} ${MONTH_LABEL[d.getMonth()]} ${d.getFullYear()}`;

  return (
    <Container className="py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-[color:var(--muted)]">
        <Link href="/" className="transition-colors hover:text-accent-600">
          Trang chủ
        </Link>
        <span className="mx-2">/</span>
        <Link href="/blog" className="transition-colors hover:text-accent-600">
          Blog
        </Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-[color:var(--text)]">{post.title}</span>
      </nav>

      <article className="mx-auto max-w-3xl space-y-6">
        <header className="space-y-4">
          <Link
            href={`/blog?category=${encodeURIComponent(post.category)}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-700 transition-colors hover:bg-accent-100"
          >
            {post.category}
          </Link>

          <h1 className="text-3xl sm:text-5xl font-bold leading-tight tracking-tight text-[color:var(--text)]">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[color:var(--muted)]">
            <span className="inline-flex items-center gap-1.5">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              {dateLabel}
            </span>
            {post.tags.length > 0 ? (
              <span className="inline-flex items-center gap-1.5">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M20.59 13.41L13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                  <path d="M7 7h.01" />
                </svg>
                {post.tags.join(", ")}
              </span>
            ) : null}
          </div>

          {post.excerpt ? (
            <p className="text-base sm:text-lg leading-relaxed text-[color:var(--muted)]">
              {post.excerpt}
            </p>
          ) : null}
        </header>

        {post.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.thumbnail}
            alt={post.title}
            className="w-full rounded-2xl border border-[color:var(--border)] object-cover shadow-sm"
          />
        ) : null}

        <div
          className="blog-content space-y-4 text-[15px] leading-relaxed text-[color:var(--text)]"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <footer className="mt-8 rounded-xl border border-[color:var(--border)] bg-[color:var(--panel)] p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[color:var(--muted)]">
              Bài viết có ích? Khám phá thêm các bài khác.
            </p>
            <Link
              href="/blog"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border-2 border-transparent bg-accent-500 px-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-500 hover:bg-white hover:text-brand-600 hover:shadow-md active:scale-95"
            >
              ← Về danh sách Blog
            </Link>
          </div>
        </footer>
      </article>

      {related.length > 0 ? (
        <section className="mx-auto mt-14 max-w-6xl">
          <h2 className="mb-6 inline-block border-b-2 border-accent-500 pb-1 text-xl sm:text-2xl font-bold text-[color:var(--text)]">
            Bài viết liên quan
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      ) : null}
    </Container>
  );
}

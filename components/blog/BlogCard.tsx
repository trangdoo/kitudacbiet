import Link from "next/link";
import { cn } from "@/lib/cn";

export type BlogCardPost = {
  slug: string;
  title: string;
  excerpt: string;
  thumbnail: string | null;
  category: string;
  createdAt: Date | string;
};

const MONTH_LABEL = [
  "Th1", "Th2", "Th3", "Th4", "Th5", "Th6",
  "Th7", "Th8", "Th9", "Th10", "Th11", "Th12",
];

export function BlogCard({ post, className }: { post: BlogCardPost; className?: string }) {
  const d = new Date(post.createdAt);
  const day = d.getDate().toString().padStart(2, "0");
  const month = MONTH_LABEL[d.getMonth()] ?? "Th1";

  return (
    <article
      className={cn(
        "group flex flex-col rounded-2xl border border-[color:var(--border)] bg-white shadow-sm transition-all duration-300",
        "hover:-translate-y-1 hover:border-accent-300 hover:shadow-lg hover:shadow-accent-500/15",
        className,
      )}
    >
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-[16/10] overflow-hidden rounded-t-2xl"
      >
        {post.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.thumbnail}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-100 via-white to-accent-100 text-5xl">
            📰
          </div>
        )}
      </Link>

      <div className="relative flex flex-1 flex-col gap-3 p-5 pt-10">
        {/* Date badge — pops up over the image, not clipped */}
        <div className="pointer-events-none absolute -top-9 left-5 flex h-[72px] w-[72px] flex-col items-center justify-center rounded-full bg-accent-500 text-white shadow-md shadow-accent-500/40">
          <span className="text-xl font-extrabold leading-none">{day}</span>
          <span className="mt-1 text-xs font-semibold leading-none">{month}</span>
        </div>

        <Link
          href={`/blog?category=${encodeURIComponent(post.category)}`}
          className="text-xs font-semibold uppercase tracking-wider text-accent-600 transition-colors hover:text-accent-700"
        >
          {post.category}
        </Link>

        <Link
          href={`/blog/${post.slug}`}
          className="block text-lg font-bold uppercase leading-snug text-[color:var(--text)] transition-colors group-hover:text-accent-600 sm:text-xl"
        >
          {post.title}
        </Link>

        <p className="line-clamp-3 text-sm leading-relaxed text-[color:var(--muted)]">
          {post.excerpt}
        </p>

        <div className="mt-auto pt-2">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 transition-all duration-200 hover:gap-2.5 hover:text-accent-700"
          >
            Chi Tiết
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}

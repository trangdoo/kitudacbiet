import Link from "next/link";
import { Container } from "@/components/layout/Container";

type Props = {
  title: string;
  updated: string;
  description: string;
  children: React.ReactNode;
};

export function LegalLayout({ title, updated, description, children }: Props) {
  return (
    <Container className="py-8 sm:py-12">
      <nav className="mb-6 text-sm text-[color:var(--muted)]">
        <Link href="/" className="transition-colors hover:text-accent-600">
          Trang chủ
        </Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-[color:var(--text)]">{title}</span>
      </nav>

      <article className="mx-auto max-w-3xl space-y-6">
        <header className="space-y-3 border-b border-[color:var(--border)] pb-6">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[color:var(--text)]">
            {title}
          </h1>
          <p className="text-sm leading-relaxed text-[color:var(--muted)]">
            {description}
          </p>
          <p className="text-xs text-[color:var(--muted)]">
            Cập nhật lần cuối:{" "}
            <span className="font-medium text-brand-700">{updated}</span>
          </p>
        </header>

        <div className="prose-legal space-y-6 text-[15px] leading-relaxed text-[color:var(--text)]">
          {children}
        </div>

        <footer className="mt-10 rounded-xl border border-[color:var(--border)] bg-[color:var(--panel)] p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[color:var(--muted)]">
              Có câu hỏi về nội dung trên? Hãy liên hệ chúng tôi.
            </p>
            <Link
              href="/#lien-he"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-accent-500 px-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-600 hover:shadow-md active:scale-95"
            >
              Liên hệ hỗ trợ →
            </Link>
          </div>
        </footer>
      </article>
    </Container>
  );
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  const id = heading
    .toLowerCase()
    .replace(/[^a-z0-9\u00C0-\u1EF9]+/g, "-")
    .replace(/^-|-$/g, "");
  return (
    <section id={id} className="scroll-mt-24 space-y-3">
      <h2 className="text-xl sm:text-2xl font-bold text-[color:var(--text)]">
        {heading}
      </h2>
      <div className="space-y-3 text-[color:var(--muted)]">{children}</div>
    </section>
  );
}

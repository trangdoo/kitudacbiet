import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { TaoKyTuSidebar } from "@/components/tao-ky-tu/Sidebar";

export default function TaoKyTuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Container className="py-8 sm:py-12">
      <div className="mb-6 text-sm text-[color:var(--muted)]">
        <Link href="/" className="transition-colors hover:text-brand-600">
          Trang chủ
        </Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-[color:var(--text)]">Tạo kí tự</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-10">
        <TaoKyTuSidebar />
        <main className="min-w-0">{children}</main>
      </div>
    </Container>
  );
}

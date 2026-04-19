import { Container } from "@/components/layout/Container";

export const metadata = {
  title: "Blog — Mẹo đặt tên & hướng dẫn",
  description:
    "Bài viết hướng dẫn tạo nickname game, mẹo đặt tên, tổng hợp ký tự đặc biệt hot.",
};

export default function BlogListPage() {
  return (
    <Container className="py-10">
      <h1 className="text-3xl font-bold mb-2">Blog</h1>
      <p className="text-[color:var(--muted)]">
        Danh sách bài viết sẽ được build ở bước tiếp theo.
      </p>
    </Container>
  );
}

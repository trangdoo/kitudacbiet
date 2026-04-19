import { Container } from "@/components/layout/Container";

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  return (
    <Container className="py-10">
      <h1 className="text-3xl font-bold mb-2">Bài viết</h1>
      <p className="text-[color:var(--muted)]">
        Slug: <code>{params.slug}</code>
      </p>
      <p className="text-[color:var(--muted)] mt-2">
        Chi tiết bài viết sẽ được build ở bước tiếp theo.
      </p>
    </Container>
  );
}

import { Container } from "@/components/layout/Container";

export const metadata = {
  title: "Thư viện ký tự đặc biệt Unicode",
  description:
    "Thư viện ký tự đặc biệt Unicode phân loại theo chủ đề, copy một chạm.",
};

export default function CharactersPage() {
  return (
    <Container className="py-10">
      <h1 className="text-3xl font-bold mb-2">Thư viện ký tự</h1>
      <p className="text-[color:var(--muted)]">
        UI thư viện ký tự sẽ được build ở bước tiếp theo.
      </p>
    </Container>
  );
}

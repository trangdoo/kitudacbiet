import { Container } from "@/components/layout/Container";

export const metadata = {
  title: "Tạo tên game với ký tự đặc biệt",
  description:
    "Công cụ Generator tạo nickname game đẹp với hơn 10 font Unicode và template trang trí.",
};

export default function GeneratePage() {
  return (
    <Container className="py-10">
      <h1 className="text-3xl font-bold mb-2">Generator</h1>
      <p className="text-[color:var(--muted)]">
        UI Generator sẽ được build ở bước tiếp theo.
      </p>
    </Container>
  );
}

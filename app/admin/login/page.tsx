import { Container } from "@/components/layout/Container";

export const metadata = { title: "Đăng nhập Admin" };

export default function LoginPage() {
  return (
    <Container className="py-20 max-w-sm">
      <h1 className="text-2xl font-bold mb-2">Đăng nhập Admin</h1>
      <p className="text-[color:var(--muted)] text-sm">
        Form đăng nhập sẽ được build ở bước tiếp theo.
      </p>
    </Container>
  );
}

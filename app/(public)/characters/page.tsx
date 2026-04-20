import { Container } from "@/components/layout/Container";
import { Hero } from "@/components/content/Hero";
import { CharactersExplorer } from "@/components/characters/CharactersExplorer";

export const metadata = {
  title: "Thư viện ký tự đặc biệt Unicode",
  description:
    "Thư viện ký tự đặc biệt Unicode phân loại theo chủ đề — tìm kiếm nhanh, copy một chạm để dùng ngay trên game, MXH, bio.",
};

export default function CharactersPage() {
  return (
    <Container className="py-8 sm:py-12 space-y-8 sm:space-y-10">
      <Hero
        title="Thư viện ký tự đặc biệt"
        subtitle={
          <>
            Hàng ngàn ký tự Unicode phân loại theo chủ đề. Tìm kiếm nhanh, bấm
            vào ký tự để copy và dán ngay vào game, Facebook, Zalo, bio…
          </>
        }
      />

      <CharactersExplorer />
    </Container>
  );
}

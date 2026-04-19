import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { AdSlot } from "@/components/ads/AdSlot";
import { Hero } from "@/components/content/Hero";
import { Section } from "@/components/content/Section";
import { ToolsGrid, type Tool } from "@/components/content/ToolsGrid";
import { FaqList, type FaqItem } from "@/components/content/FaqList";
import { Features, type Feature } from "@/components/content/Features";
import { StatsBanner, type Stat } from "@/components/content/StatsBanner";
import { GeneratorTool } from "@/components/generator/GeneratorTool";
import { StickyInputBar } from "@/components/generator/StickyInputBar";
import { TOTAL_FONT_COUNT } from "@/components/generator/fontCategories";

const TOOLS: Tool[] = [
  {
    href: "/generate",
    icon: "✨",
    title: "Tạo tên game",
    description: "Biến tên của bạn thành nickname chất với hàng chục template ngầu.",
    cta: "Tạo ngay",
  },
  {
    href: "/characters",
    icon: "🔣",
    title: "Thư viện ký tự",
    description: "Hàng ngàn ký tự đặc biệt Unicode phân loại theo chủ đề.",
    cta: "Xem ký tự",
  },
  {
    href: "/blog",
    icon: "📖",
    title: "Blog & Mẹo",
    description: "Hướng dẫn đặt tên, mẹo chọn ký tự, cập nhật font mới.",
    cta: "Đọc blog",
  },
];

const FEATURES: Feature[] = [
  { icon: "✨", title: "Hơn 10 font Unicode", description: "Bold, Script, Fraktur, Double Struck…" },
  { icon: "⚡", title: "Xem trực tiếp", description: "Gõ tới đâu hiển thị tới đó, không chờ đợi." },
  { icon: "📋", title: "Copy một chạm", description: "Một cú click là dán được mọi nơi." },
  { icon: "🎮", title: "Hợp game & MXH", description: "Dùng được trên FB, Zalo, PUBG, Liên Quân…" },
  { icon: "🆓", title: "Miễn phí", description: "Không cần đăng ký, không quảng cáo chen ngang." },
  { icon: "📱", title: "Mobile friendly", description: "Giao diện tối ưu cho điện thoại." },
];

const STATS: Stat[] = [
  { value: "45.000", label: "Ký tự đặc biệt" },
  { value: "24.485.968", label: "Tên ký tự" },
  { value: "50K+", label: "Lượt truy cập" },
];

const FAQS: FaqItem[] = [
  {
    q: "Ký tự đặc biệt có chạy được trên mọi thiết bị không?",
    a: "Có. Đây là ký tự Unicode chuẩn nên iPhone, Android, Windows, Mac đều hiển thị bình thường — miễn là nền tảng hỗ trợ Unicode (hầu hết đều có).",
  },
  {
    q: "Mình dùng được ở đâu?",
    a: "Facebook, Zalo, TikTok, Instagram, Discord, PUBG, Liên Quân, Free Fire, Roblox, và bất kỳ chỗ nào cho phép nhập text.",
  },
  {
    q: "Website này có thu phí không?",
    a: "Không. 100% miễn phí, không giới hạn số lần tạo, không cần đăng ký tài khoản.",
  },
  {
    q: "Tên có bị game khóa không?",
    a: "Ký tự Unicode được các game phổ biến chấp nhận. Tuy nhiên một số game có danh sách ký tự riêng — nếu gặp lỗi, hãy thử font khác.",
  },
];

export default function HomePage() {
  return (
    <>
      <StickyInputBar />

      <Container className="py-8 sm:py-12 space-y-10 sm:space-y-14">
        <Hero
          title="Ký tự đặc biệt & Tên game"
          subtitle={
            <>
              Hơn {TOTAL_FONT_COUNT} font Unicode sẵn sàng. Nhập tên của bạn, xem
              trực tiếp, copy &amp; dán mọi nơi — game, MXH, bio.
            </>
          }
          actions={
            <>
              <Link href="#generator">
                <Button size="lg">✦ Tạo tên ngay</Button>
              </Link>
              <Link href="/characters">
                <Button size="lg" variant="secondary">
                  Thư viện ký tự
                </Button>
              </Link>
            </>
          }
        />

        <AdSlot name="HEADER" />

        <div id="generator" className="scroll-mt-20">
          <GeneratorTool />
        </div>

        <AdSlot name="MIDDLE" />

        <StatsBanner items={STATS} />

        <Section
          id="mission"
          title="Mục tiêu của chúng tôi"
          subtitle="Vì sao Kitudacbiet tồn tại."
        >
          <div className="grid gap-6 sm:grid-cols-2 text-sm leading-relaxed text-[color:var(--muted)]">
            <p>
              Chúng tôi tin rằng mỗi cái tên đều có thể trở nên{" "}
              <strong className="text-white">độc đáo và dễ nhớ</strong>. Kitudacbiet
              được xây dựng để game thủ Việt, creator và bất kỳ ai dùng MXH có thể
              tạo nickname đẹp trong vài giây — không cần app, không cần đăng ký,
              không cần kiến thức Unicode.
            </p>
            <p>
              Chúng tôi cam kết giữ sản phẩm{" "}
              <strong className="text-white">miễn phí, nhanh và sạch</strong>:
              không popup, không quảng cáo chen ngang trải nghiệm, không lưu trữ
              dữ liệu cá nhân. Toàn bộ transform chạy ngay trên trình duyệt của bạn.
            </p>
          </div>
        </Section>

        <Section
          title="Công cụ khác"
          subtitle="Khám phá toàn bộ hệ sinh thái Kitudacbiet."
        >
          <ToolsGrid tools={TOOLS} />
        </Section>

        <Section title="Vì sao chọn Kitudacbiet?">
          <Features items={FEATURES} />
        </Section>

        <Section id="how-to-use" title="Hướng dẫn sử dụng">
          <ol className="list-decimal space-y-2 pl-5 text-sm text-[color:var(--muted)] leading-relaxed">
            <li>
              <strong className="text-white">Nhập tên</strong> vào ô bên trên.
            </li>
            <li>
              <strong className="text-white">Xem trực tiếp</strong> các biến thể font
              — mỗi card hiển thị một phong cách khác nhau.
            </li>
            <li>
              Nhấn <strong className="text-white">Copy</strong> ở font bạn thích.
            </li>
            <li>
              <strong className="text-white">Dán</strong> vào game, Facebook, Zalo,
              Instagram, Discord…
            </li>
          </ol>
        </Section>

        <Section id="faq" title="Câu hỏi thường gặp">
          <FaqList items={FAQS} />
        </Section>

        <AdSlot name="FOOTER" />
      </Container>
    </>
  );
}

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

const TOOLS: Tool[] = [
  {
    href: "/#generator",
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

const CONTACT_INFO: { label: string; value: string; icon: React.ReactNode }[] = [
  {
    label: "Gọi điện",
    value: "+84 123 456 789",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "hello@kitudacbiet.tv",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </svg>
    ),
  },
  {
    label: "Website",
    value: "kitudacbiet.tv",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20M12 2a15.3 15.3 0 0 0 0 20" />
      </svg>
    ),
  },
  {
    label: "Địa chỉ",
    value: "Hà Nội, Việt Nam",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

const SOCIAL_LINKS: { label: string; href: string; icon: React.ReactNode }[] = [
  {
    label: "Facebook",
    href: "https://fb.com/kitudacbiet",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M13 22v-8h3l1-4h-4V7.5c0-1 .5-2 2-2h2V2h-3c-3 0-5 1.5-5 5v3H6v4h3v8h4z" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "https://twitter.com/kitudacbiet",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M18.244 2H21l-6.54 7.47L22 22h-6.812l-5.34-6.985L3.7 22H1l7.02-8.01L1 2h6.99l4.828 6.39L18.244 2zm-1.194 18h1.655L7.05 4H5.3L17.05 20z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/kitudacbiet",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:hello@kitudacbiet.tv",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </svg>
    ),
  },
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
          title="Ký tự đặc biệt & Tên game cực chất"
          subtitle={
            <>
              Tạo ký tự đặc biệt và tên game cực chất chỉ trong vài giây. Nhập
              nội dung của bạn, xem trước hàng loạt kiểu chữ ngay lập tức và
              copy nhanh để dùng trên mọi nền tảng mà không cần cài đặt hay
              đăng ký.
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
              <strong className="text-brand-700">độc đáo và dễ nhớ</strong>. Kitudacbiet
              được xây dựng để game thủ Việt, creator và bất kỳ ai dùng MXH có thể
              tạo nickname đẹp trong vài giây — không cần app, không cần đăng ký,
              không cần kiến thức Unicode.
            </p>
            <p>
              Chúng tôi cam kết giữ sản phẩm{" "}
              <strong className="text-brand-700">miễn phí, nhanh và sạch</strong>:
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
              <strong className="text-brand-700">Nhập tên</strong> vào ô bên trên.
            </li>
            <li>
              <strong className="text-brand-700">Xem trực tiếp</strong> các biến thể font
              — mỗi card hiển thị một phong cách khác nhau.
            </li>
            <li>
              Nhấn <strong className="text-brand-700">Copy</strong> ở font bạn thích.
            </li>
            <li>
              <strong className="text-brand-700">Dán</strong> vào game, Facebook, Zalo,
              Instagram, Discord…
            </li>
          </ol>
        </Section>

        <Section id="faq" title="Câu hỏi thường gặp">
          <FaqList items={FAQS} />
        </Section>

        <section
          id="lien-he"
          data-scroll-spy="true"
          className="relative scroll-mt-20 overflow-hidden rounded-3xl border border-[color:var(--border)] bg-gradient-to-br from-[color:var(--panel)] via-[color:var(--panel-alt)] to-[color:var(--panel)] p-6 sm:p-10 shadow-sm"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-2 lg:gap-14">
            <form
              action="mailto:hello@kitudacbiet.tv"
              method="post"
              encType="text/plain"
              className="flex flex-col gap-4 rounded-2xl border border-[color:var(--border)] bg-[color:var(--panel)]/80 p-5 shadow-sm backdrop-blur-sm sm:p-6"
            >
              <label className="group flex flex-col gap-1.5 text-sm">
                <span className="font-medium text-[color:var(--text)] transition-colors group-focus-within:text-accent-600">
                  Họ và tên
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Nhập họ và tên"
                  className="h-11 rounded-lg border border-[color:var(--border)] bg-[color:var(--panel-alt)] px-3 text-sm text-[color:var(--text)] placeholder:text-[color:var(--muted)] outline-none transition-all duration-200 hover:border-accent-400/60 focus:-translate-y-0.5 focus:border-accent-500 focus:shadow-md focus:shadow-accent-500/10 focus:ring-2 focus:ring-accent-500/20"
                />
              </label>
              <label className="group flex flex-col gap-1.5 text-sm">
                <span className="font-medium text-[color:var(--text)] transition-colors group-focus-within:text-accent-600">
                  Email
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className="h-11 rounded-lg border border-[color:var(--border)] bg-[color:var(--panel-alt)] px-3 text-sm text-[color:var(--text)] placeholder:text-[color:var(--muted)] outline-none transition-all duration-200 hover:border-accent-400/60 focus:-translate-y-0.5 focus:border-accent-500 focus:shadow-md focus:shadow-accent-500/10 focus:ring-2 focus:ring-accent-500/20"
                />
              </label>
              <label className="group flex flex-col gap-1.5 text-sm">
                <span className="font-medium text-[color:var(--text)] transition-colors group-focus-within:text-accent-600">
                  Số điện thoại
                </span>
                <input
                  type="tel"
                  name="phone"
                  placeholder="0xxx xxx xxx"
                  className="h-11 rounded-lg border border-[color:var(--border)] bg-[color:var(--panel-alt)] px-3 text-sm text-[color:var(--text)] placeholder:text-[color:var(--muted)] outline-none transition-all duration-200 hover:border-accent-400/60 focus:-translate-y-0.5 focus:border-accent-500 focus:shadow-md focus:shadow-accent-500/10 focus:ring-2 focus:ring-accent-500/20"
                />
              </label>
              <label className="group flex flex-col gap-1.5 text-sm">
                <span className="font-medium text-[color:var(--text)] transition-colors group-focus-within:text-accent-600">
                  Nội dung
                </span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Nhập nội dung tin nhắn..."
                  className="rounded-lg border border-[color:var(--border)] bg-[color:var(--panel-alt)] px-3 py-2 text-sm text-[color:var(--text)] placeholder:text-[color:var(--muted)] outline-none transition-all duration-200 hover:border-accent-400/60 focus:-translate-y-0.5 focus:border-accent-500 focus:shadow-md focus:shadow-accent-500/10 focus:ring-2 focus:ring-accent-500/20"
                />
              </label>
              <div>
                <button
                  type="submit"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg border-2 border-transparent bg-gradient-to-r from-accent-500 to-accent-600 px-7 text-sm font-semibold uppercase tracking-wider text-white shadow-md shadow-accent-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400 hover:from-brand-500 hover:to-brand-600 hover:text-white hover:shadow-lg hover:shadow-brand-500/30 active:translate-y-0 active:scale-95"
                >
                  <span>Gửi tin nhắn</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </form>

            <div className="flex flex-col gap-7">
              <div className="space-y-3">
                <p className="inline-flex items-center gap-2 font-serif text-xl italic text-accent-500">
                  <span className="h-px w-8 bg-accent-400" />
                  Liên hệ
                </p>
                <h2 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight text-[color:var(--text)]">
                  Kết nối với{" "}
                  <span className="relative inline-block text-accent-500">
                    chúng tôi
                    <span
                      aria-hidden
                      className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-gradient-to-r from-accent-400 to-accent-600"
                    />
                  </span>
                </h2>
                <p className="text-sm leading-relaxed text-[color:var(--muted)]">
                  Góp ý, báo lỗi, đề xuất font mới hay hợp tác quảng cáo — cứ
                  nhắn cho chúng tôi. Phản hồi thường trong vòng 24 giờ làm
                  việc.
                </p>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {CONTACT_INFO.map((it) => (
                  <li
                    key={it.label}
                    className="group flex items-center gap-3 rounded-xl border border-transparent bg-[color:var(--panel-alt)]/70 p-3 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-500/40 hover:bg-[color:var(--panel-alt)] hover:shadow-md hover:shadow-accent-500/10"
                  >
                    <span
                      aria-hidden
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-500/20 to-accent-500/30 text-accent-400 ring-1 ring-accent-500/40 shadow-sm transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:from-accent-500 group-hover:to-accent-600 group-hover:text-white group-hover:ring-accent-500 group-hover:shadow-accent-500/40"
                    >
                      {it.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[color:var(--text)]">
                        {it.label}
                      </div>
                      <div className="truncate text-sm text-[color:var(--muted)] transition-colors group-hover:text-accent-300">
                        {it.value}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="space-y-3">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--text)]">
                  Theo dõi chúng tôi
                  <span className="h-px w-8 bg-accent-400" />
                </p>
                <div className="flex items-center gap-3">
                  {SOCIAL_LINKS.map((s) => (
                    <Link
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-transparent bg-gradient-to-br from-accent-500 to-accent-600 text-white shadow-md shadow-accent-500/30 transition-all duration-300 hover:-translate-y-1 hover:border-brand-400 hover:from-brand-500 hover:to-brand-600 hover:shadow-lg hover:shadow-brand-500/30 active:scale-95"
                    >
                      {s.icon}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <AdSlot name="FOOTER" />
      </Container>
    </>
  );
}

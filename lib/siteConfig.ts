// Single source of truth for brand, contact info and footer nav.
// Edit values here → Footer/Header/metadata pick them up.

export const SITE = {
  name: "Kitudacbiet",
  tagline: "Ký tự đặc biệt & Tên game",
  description:
    "Nền tảng tạo nickname, ký tự đặc biệt và font Unicode miễn phí cho game thủ và mạng xã hội Việt Nam. Hơn 90 font sẵn sàng — nhập là xem, copy một chạm.",
  address: "123 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
  phone: "+84 909 000 111",
  phoneHref: "tel:+84909000111",
  email: "contact@kitudacbiet.com",
  emailHref: "mailto:contact@kitudacbiet.com",
  workingHours: "Thứ 2 - Chủ nhật · 8:00 - 22:00",
  responsibility: "Chịu trách nhiệm nội dung: Ban biên tập Kitudacbiet",
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "facebook" | "youtube" | "tiktok" | "instagram" | "zalo";
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Facebook", href: "https://facebook.com/", icon: "facebook" },
  { label: "YouTube", href: "https://youtube.com/", icon: "youtube" },
  { label: "TikTok", href: "https://tiktok.com/", icon: "tiktok" },
  { label: "Instagram", href: "https://instagram.com/", icon: "instagram" },
];

export type FooterColumn = {
  title: string;
  links: { href: string; label: string }[];
};

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Liên kết nhanh",
    links: [
      { href: "/", label: "Trang chủ" },
      { href: "/#generator", label: "Tạo tên game" },
      { href: "/characters", label: "Ký tự đặc biệt" },
      { href: "/tao-ky-tu/chu-kieu", label: "Công cụ tạo chữ" },
      { href: "/blog", label: "Blog & Mẹo" },
    ],
  },
  {
    title: "Danh mục font",
    links: [
      { href: "/#section-bold", label: "Bold Fonts" },
      { href: "/#section-cute", label: "Cute Fonts" },
      { href: "/#section-gaming", label: "Gaming Fonts" },
      { href: "/#section-elegant", label: "Elegant Fonts" },
      { href: "/#section-fantasy", label: "Fantasy Fonts" },
    ],
  },
  {
    title: "Hỗ trợ",
    links: [
      { href: "/#faq", label: "Câu hỏi thường gặp" },
      { href: "/#how-to-use", label: "Hướng dẫn sử dụng" },
      { href: "/terms", label: "Điều khoản" },
      { href: "/privacy", label: "Chính sách bảo mật" },
      { href: "/contact", label: "Liên hệ" },
    ],
  },
];

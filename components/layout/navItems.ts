export type NavItem = {
  href: string;
  label: string;
  exact?: boolean;
  children?: NavItem[];
};

export const PUBLIC_NAV: NavItem[] = [
  { href: "/", label: "Trang chủ", exact: true },
  { href: "/characters", label: "Ký tự" },
  {
    href: "/tao-ky-tu",
    label: "Công cụ",
    children: [
      { href: "/tao-ky-tu/chu-kieu", label: "Chữ kiểu" },
      { href: "/tao-ky-tu/chu-viet-tay", label: "Chữ viết tay" },
      { href: "/tao-ky-tu/chu-nguoc", label: "Chữ ngược" },
      { href: "/tao-ky-tu/chu-html", label: "Chữ HTML" },
    ],
  },
  { href: "/blog", label: "Blog" },
  { href: "/#lien-he", label: "Liên hệ" },
];

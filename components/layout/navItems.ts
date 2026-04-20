export type NavItem = { href: string; label: string; exact?: boolean };

export const PUBLIC_NAV: NavItem[] = [
  { href: "/", label: "Trang chủ", exact: true },
  { href: "/generate", label: "Generator" },
  { href: "/characters", label: "Ký tự" },
  { href: "/blog", label: "Blog" },
  { href: "/#lien-he", label: "Liên hệ" },
];

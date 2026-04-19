import Link from "next/link";
import { Container } from "./Container";
import { NavLink } from "./NavLink";
import { LogoMark } from "./LogoMark";
import { MobileMenu } from "./MobileMenu";
import { PUBLIC_NAV } from "./navItems";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--border)] bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <Container className="flex h-14 items-center justify-between gap-4">
        <LogoMark />

        <nav className="hidden md:flex items-center gap-1">
          {PUBLIC_NAV.map((item) => (
            <NavLink key={item.href} href={item.href} exact={item.exact}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/generate"
            className="hidden md:inline-flex h-9 items-center justify-center rounded-lg bg-brand-600 px-4 text-sm font-medium text-white hover:bg-brand-700 transition-colors"
          >
            ✦ Thử ngay
          </Link>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}

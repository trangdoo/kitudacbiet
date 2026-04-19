import Link from "next/link";
import { Container } from "./Container";
import { LogoMark } from "./LogoMark";
import { BackToTop } from "./BackToTop";
import {
  ClockIcon,
  LocationIcon,
  MailIcon,
  PhoneIcon,
  ShieldIcon,
  SocialIcon,
} from "./FooterIcons";
import { FOOTER_COLUMNS, SITE, SOCIAL_LINKS } from "@/lib/siteConfig";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[color:var(--border)] bg-[color:var(--panel)]">
      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand + contact */}
          <div className="space-y-5 sm:col-span-2 lg:col-span-2">
            <LogoMark size="lg" href="/" />
            <p className="max-w-md text-sm leading-relaxed text-[color:var(--muted)]">
              {SITE.description}
            </p>

            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-brand-600">
                  <LocationIcon />
                </span>
                <span>{SITE.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-brand-600">
                  <PhoneIcon />
                </span>
                <a href={SITE.phoneHref} className="hover:text-brand-700">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-brand-600">
                  <MailIcon />
                </span>
                <a href={SITE.emailHref} className="hover:text-brand-700">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-brand-600">
                  <ClockIcon />
                </span>
                <span>{SITE.workingHours}</span>
              </li>
              <li className="flex items-start gap-3 text-[color:var(--muted)]">
                <span className="mt-0.5 text-brand-600">
                  <ShieldIcon />
                </span>
                <span>{SITE.responsibility}</span>
              </li>
            </ul>

            <div className="pt-1">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[color:var(--muted)]">
                Theo dõi chúng tôi
              </div>
              <div className="flex flex-wrap gap-2">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--border)] bg-white text-[color:var(--muted)] transition-colors hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700"
                  >
                    <SocialIcon name={s.icon} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="lg:col-span-1">
              <h4 className="mb-3 text-sm font-semibold text-[color:var(--text)]">{col.title}</h4>
              <ul className="space-y-2 text-sm text-[color:var(--muted)]">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-brand-700">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-[color:var(--border)]">
        <Container className="flex flex-col items-start gap-3 py-5 text-xs text-[color:var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} {SITE.name}. Tất cả quyền được bảo lưu.
          </div>
          <BackToTop variant="inline" />
        </Container>
      </div>
    </footer>
  );
}

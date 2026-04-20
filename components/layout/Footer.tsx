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
    <footer className="mt-16 border-t border-brand-700 bg-brand-700 text-brand-50">
      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand + contact */}
          <div className="space-y-5 sm:col-span-2 lg:col-span-2">
            <LogoMark size="lg" href="/" />
            <p className="max-w-md text-base leading-relaxed text-brand-100">
              {SITE.description}
            </p>

            <ul className="space-y-2.5 text-base text-brand-50">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-accent-500">
                  <LocationIcon />
                </span>
                <span>{SITE.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-accent-500">
                  <PhoneIcon />
                </span>
                <a href={SITE.phoneHref} className="transition-colors hover:text-accent-500">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-accent-500">
                  <MailIcon />
                </span>
                <a href={SITE.emailHref} className="transition-colors hover:text-accent-500">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-accent-500">
                  <ClockIcon />
                </span>
                <span>{SITE.workingHours}</span>
              </li>
              <li className="flex items-start gap-3 text-brand-100">
                <span className="mt-0.5 text-accent-500">
                  <ShieldIcon />
                </span>
                <span>{SITE.responsibility}</span>
              </li>
            </ul>

            <div className="pt-1">
              <div className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-100">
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
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-transparent bg-accent-500 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-accent-600 hover:shadow-md"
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
              <h4 className="mb-3 text-base font-semibold text-white">{col.title}</h4>
              <ul className="space-y-2 text-base text-brand-100">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 origin-left transition-all duration-300 hover:translate-x-1 hover:scale-105 hover:text-accent-500"
                    >
                      <span className="h-0.5 w-0 rounded-full bg-accent-500 transition-all duration-300 group-hover:w-3" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-brand-600/60">
        <Container className="flex flex-col items-start gap-3 py-5 text-sm text-brand-100 sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} {SITE.name}. Tất cả quyền được bảo lưu.
          </div>
          <BackToTop variant="inline" />
        </Container>
      </div>
    </footer>
  );
}

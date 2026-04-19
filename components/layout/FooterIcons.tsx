import type { SocialLink } from "@/lib/siteConfig";

// Inline SVGs — avoid pulling in an icon library for a footer. Each icon is
// a tiny stateless component so the Footer file stays readable.

const CLS = "h-4 w-4 shrink-0";

export function LocationIcon() {
  return (
    <svg className={CLS} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-7.5-7-12a7 7 0 1 1 14 0c0 4.5-7 12-7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg className={CLS} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4.5a2 2 0 0 1 2-2h2.3a1 1 0 0 1 1 .76l1.1 4.4a1 1 0 0 1-.3 1l-1.6 1.3a14 14 0 0 0 6.3 6.3l1.3-1.6a1 1 0 0 1 1-.3l4.4 1.1a1 1 0 0 1 .76 1V20a2 2 0 0 1-2 2h-.5A17.5 17.5 0 0 1 4 5Z" />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg className={CLS} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function ClockIcon() {
  return (
    <svg className={CLS} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
    </svg>
  );
}

export function ShieldIcon() {
  return (
    <svg className={CLS} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 5 6v6c0 4.5 3 8 7 9 4-1 7-4.5 7-9V6l-7-3Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function SocialIcon({ name }: { name: SocialLink["icon"] }) {
  const cls = "h-4 w-4";
  switch (name) {
    case "facebook":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.6-1.5H16.5V4.4A22 22 0 0 0 14.2 4.3c-2.3 0-3.7 1.4-3.7 3.8v2.4H8v3h2.5V21h3Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 8.2a2.7 2.7 0 0 0-1.9-1.9C18.4 6 12 6 12 6s-6.4 0-8.1.3A2.7 2.7 0 0 0 2 8.2 28 28 0 0 0 1.7 12 28 28 0 0 0 2 15.8c.2 1 1 1.7 1.9 1.9C5.6 18 12 18 12 18s6.4 0 8.1-.3a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22.3 12 28 28 0 0 0 22 8.2ZM10 15V9l5.2 3L10 15Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M16.5 3h-3v12.3a2.5 2.5 0 1 1-2.5-2.5c.3 0 .6 0 .8.1V9.8a5.5 5.5 0 1 0 4.7 5.5V9a6 6 0 0 0 3.5 1.1V7a3.5 3.5 0 0 1-3.5-4Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
      );
    case "zalo":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3a9 9 0 0 0-7.5 14l-1 4 4-1A9 9 0 1 0 12 3Zm-3 7h6v1.4l-3.6 3.6H15V17H9v-1.4l3.6-3.6H9V10Z" />
        </svg>
      );
  }
}

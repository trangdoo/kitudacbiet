"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { useActiveSection } from "./scrollSpy";

type Variant = "pill" | "underline" | "block";

type Props = {
  href: string;
  children: React.ReactNode;
  exact?: boolean;
  variant?: Variant;
  onClick?: () => void;
  className?: string;
};

function parseHref(href: string): { path: string; hash: string | null } {
  const i = href.indexOf("#");
  if (i === -1) return { path: href || "/", hash: null };
  const path = href.slice(0, i) || "/";
  const hash = href.slice(i + 1) || null;
  return { path, hash };
}

export function NavLink({
  href,
  children,
  exact = false,
  variant = "underline",
  onClick,
  className,
}: Props) {
  const pathname = usePathname();
  const { path, hash } = parseHref(href);
  const activeSection = useActiveSection();

  const onPath = exact ? pathname === path : pathname?.startsWith(path);

  let active: boolean;
  if (hash) {
    active = Boolean(onPath) && activeSection === hash;
  } else if (exact && pathname === path) {
    active = activeSection === null;
  } else {
    active = Boolean(onPath);
  }

  if (variant === "pill") {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={cn(
          "rounded-md px-3 py-2 text-sm transition-colors",
          active
            ? "bg-brand-50 text-brand-700"
            : "text-[color:var(--muted)] hover:text-[color:var(--text)] hover:bg-slate-100",
          className
        )}
      >
        {children}
      </Link>
    );
  }

  if (variant === "block") {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={cn(
          "block rounded-md px-3 py-3 text-base transition-colors",
          active
            ? "bg-brand-50 text-brand-700"
            : "text-[color:var(--muted)] hover:text-[color:var(--text)] hover:bg-slate-100",
          className
        )}
      >
        {children}
      </Link>
    );
  }

  // underline (default) — desktop top nav
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group relative px-2 py-2 text-sm transition-colors duration-200 active:scale-95",
        active
          ? "text-brand-700"
          : "text-[color:var(--muted)] hover:text-brand-600",
        className
      )}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          "absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full transition-all duration-300 ease-out",
          active
            ? "scale-x-100 bg-gradient-to-r from-brand-500 to-accent-500 opacity-100"
            : "scale-x-0 bg-brand-500 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
        )}
      />
    </Link>
  );
}

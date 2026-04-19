"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

type Variant = "pill" | "underline" | "block";

type Props = {
  href: string;
  children: React.ReactNode;
  exact?: boolean;
  variant?: Variant;
  onClick?: () => void;
  className?: string;
};

export function NavLink({
  href,
  children,
  exact = false,
  variant = "underline",
  onClick,
  className,
}: Props) {
  const pathname = usePathname();
  const active = exact ? pathname === href : pathname?.startsWith(href);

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
        "relative px-2 py-2 text-sm transition-colors",
        active ? "text-[color:var(--text)]" : "text-[color:var(--muted)] hover:text-[color:var(--text)]",
        className
      )}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          "absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full transition-all",
          active
            ? "bg-gradient-to-r from-brand-500 to-accent-500 opacity-100"
            : "opacity-0"
        )}
      />
    </Link>
  );
}

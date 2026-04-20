"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

type Item = { href: string; label: string; icon: React.ReactNode; exact?: boolean };

const ICON = (d: string) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-[18px] w-[18px]"
  >
    <path d={d} />
  </svg>
);

const LINKS: Item[] = [
  { href: "/admin", label: "Dashboard", exact: true, icon: ICON("M3 12l9-9 9 9v9a2 2 0 0 1-2 2h-4v-7H10v7H6a2 2 0 0 1-2-2v-9z") },
  { href: "/admin/posts", label: "Bài viết", icon: ICON("M4 4h12l4 4v12a2 2 0 0 1-2 2H4V4zM16 4v4h4M8 10h8M8 14h8M8 18h5") },
  { href: "/admin/ads", label: "Quảng cáo", icon: ICON("M3 9l9-6 9 6v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9zM9 21v-6h6v6") },
  { href: "/admin/characters", label: "Ký tự", icon: ICON("M4 7V4h16v3M9 20h6M12 4v16") },
];

export function AdminSidebar() {
  const pathname = usePathname() ?? "";

  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-[color:var(--border)] bg-white">
      <div className="flex items-center gap-2 border-b border-[color:var(--border)] px-5 py-4">
        <span
          aria-hidden
          className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-sm"
        >
          ✦
        </span>
        <div className="min-w-0">
          <div className="truncate text-sm font-bold text-[color:var(--text)]">
            kitudacbiet.tv
          </div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-accent-600">
            Admin Panel
          </div>
        </div>
      </div>

      <nav className="flex flex-col gap-1 p-3">
        {LINKS.map((l) => {
          const active = l.exact ? pathname === l.href : pathname.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200",
                active
                  ? "bg-brand-600 text-white shadow-sm"
                  : "text-[color:var(--muted)] hover:-translate-y-0.5 hover:bg-slate-100 hover:text-[color:var(--text)]",
              )}
            >
              <span
                className={cn(
                  "transition-colors",
                  active ? "text-white" : "text-[color:var(--muted)] group-hover:text-accent-600",
                )}
              >
                {l.icon}
              </span>
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-[color:var(--border)] p-3">
        <Link
          href="/"
          className="mb-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[color:var(--muted)] transition-colors hover:bg-slate-100 hover:text-[color:var(--text)]"
        >
          ← Về trang chủ
        </Link>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
        >
          Đăng xuất
        </button>
      </div>
    </aside>
  );
}

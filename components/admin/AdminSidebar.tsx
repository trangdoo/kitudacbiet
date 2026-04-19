"use client";

import { signOut } from "next-auth/react";
import { LogoMark } from "@/components/layout/LogoMark";
import { NavLink } from "@/components/layout/NavLink";

const LINKS = [
  { href: "/admin", label: "Dashboard", exact: true },
  { href: "/admin/ads", label: "Quảng cáo" },
  { href: "/admin/posts", label: "Bài viết" },
  { href: "/admin/characters", label: "Ký tự" },
];

export function AdminSidebar() {
  return (
    <aside className="w-56 shrink-0 border-r border-[color:var(--border)] bg-[color:var(--panel)] min-h-screen p-4 flex flex-col gap-1">
      <div className="mb-4">
        <LogoMark href="/admin" />
      </div>
      {LINKS.map((l) => (
        <NavLink key={l.href} href={l.href} exact={l.exact} variant="pill">
          {l.label}
        </NavLink>
      ))}
      <div className="mt-auto">
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="w-full text-left rounded-md px-3 py-2 text-sm text-[color:var(--muted)] hover:bg-slate-100 hover:text-[color:var(--text)]"
        >
          Đăng xuất
        </button>
      </div>
    </aside>
  );
}

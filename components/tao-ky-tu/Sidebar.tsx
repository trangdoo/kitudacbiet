"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const ITEMS = [
  { href: "/tao-ky-tu/chu-kieu", label: "Chữ kiểu", icon: "𝔸", desc: "Bold, Italic, Script, Fraktur…" },
  { href: "/tao-ky-tu/chu-viet-tay", label: "Chữ viết tay", icon: "𝒜", desc: "Nét viết tay uyển chuyển" },
  { href: "/tao-ky-tu/chu-nguoc", label: "Chữ ngược", icon: "∀", desc: "Lật ngược, soi gương" },
  { href: "/tao-ky-tu/chu-html", label: "Chữ HTML", icon: "⟨⟩", desc: "Màu, viền, shadow tùy chỉnh" },
];

export function TaoKyTuSidebar() {
  const pathname = usePathname();

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--panel)] p-3 shadow-sm">
        <div className="mb-2 px-2 pt-1 pb-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[color:var(--muted)]">
            Tạo kí tự
          </h2>
        </div>
        <nav className="flex flex-col gap-1">
          {ITEMS.map((it) => {
            const active = pathname === it.href;
            return (
              <Link
                key={it.href}
                href={it.href}
                className={cn(
                  "group flex items-start gap-3 rounded-lg border border-transparent px-3 py-2.5 transition-all duration-200",
                  active
                    ? "border-accent-500/40 bg-accent-500/15 shadow-sm"
                    : "hover:-translate-y-0.5 hover:border-accent-500/30 hover:bg-accent-500/10",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-lg transition-colors",
                    active
                      ? "bg-accent-500 text-white"
                      : "bg-[color:var(--panel-alt)] text-[color:var(--muted)] group-hover:bg-accent-500 group-hover:text-white",
                  )}
                >
                  {it.icon}
                </span>
                <div className="min-w-0">
                  <div
                    className={cn(
                      "text-sm font-semibold transition-colors",
                      active
                        ? "text-accent-300"
                        : "text-[color:var(--text)] group-hover:text-accent-300",
                    )}
                  >
                    {it.label}
                  </div>
                  <div className="text-xs text-[color:var(--muted)]">
                    {it.desc}
                  </div>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

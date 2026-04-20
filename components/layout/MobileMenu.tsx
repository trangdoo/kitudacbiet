"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { NavLink } from "./NavLink";
import { PUBLIC_NAV } from "./navItems";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const expanded: "true" | "false" = open ? "true" : "false";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Đóng menu" : "Mở menu"}
        aria-expanded={expanded}
        className="inline-flex items-center justify-center rounded-md p-2 text-[color:var(--text)] hover:bg-slate-100 md:hidden"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          {open ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {/* Backdrop */}
      <div
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 top-14 z-30 bg-slate-900/30 backdrop-blur-sm transition-opacity md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />

      {/* Slide-down panel */}
      <div
        className={cn(
          "fixed inset-x-0 top-14 z-40 border-b border-[color:var(--border)] bg-white shadow-lg transition-transform md:hidden",
          open ? "translate-y-0" : "-translate-y-[110%]"
        )}
      >
        <nav className="flex flex-col gap-1 p-4">
          {PUBLIC_NAV.map((item) => (
            <div key={item.href}>
              <NavLink
                href={item.href}
                exact={item.exact}
                variant="block"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
              {item.children ? (
                <div className="ml-4 border-l border-[color:var(--border)] pl-2">
                  {item.children.map((child) => (
                    <NavLink
                      key={child.href}
                      href={child.href}
                      variant="block"
                      onClick={() => setOpen(false)}
                      className="text-sm"
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          <Link
            href="/#generator"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex h-10 items-center justify-center rounded-lg bg-brand-600 px-4 text-sm font-medium text-white hover:bg-brand-700"
          >
            ✦ Thử ngay
          </Link>
        </nav>
      </div>
    </>
  );
}

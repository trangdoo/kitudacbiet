"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { NavItem } from "./navItems";

export function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const active = pathname?.startsWith(item.href) ?? false;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open ? "true" : "false"}
        className={cn(
          "group relative inline-flex items-center gap-1 px-2 py-2 text-base font-medium transition-colors duration-200 active:scale-95",
          active ? "text-white" : "text-white/80 hover:text-white",
        )}
      >
        <span>{item.label}</span>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn("h-3.5 w-3.5 transition-transform duration-200", open && "rotate-180")}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
        <span
          aria-hidden
          className={cn(
            "absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full transition-all duration-300 ease-out",
            active
              ? "scale-x-100 bg-gradient-to-r from-brand-500 to-accent-500 opacity-100"
              : "scale-x-0 bg-brand-500 opacity-0 group-hover:scale-x-100 group-hover:opacity-100",
          )}
        />
      </button>

      <div
        className={cn(
          "absolute left-1/2 top-full z-50 mt-2 w-56 -translate-x-1/2 origin-top overflow-hidden rounded-xl border border-[color:var(--border)] bg-white p-1.5 shadow-lg transition-all duration-200",
          open
            ? "scale-100 opacity-100"
            : "pointer-events-none scale-95 opacity-0",
        )}
      >
        {item.children?.map((child) => {
          const isActive = pathname === child.href;
          return (
            <Link
              key={child.href}
              href={child.href}
              className={cn(
                "group/item flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-brand-50 text-brand-700"
                  : "text-[color:var(--muted)] hover:translate-x-0.5 hover:bg-accent-50 hover:text-accent-600",
              )}
            >
              <span>{child.label}</span>
              <span
                aria-hidden
                className="opacity-0 transition-all duration-200 group-hover/item:translate-x-0.5 group-hover/item:opacity-100"
              >
                →
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

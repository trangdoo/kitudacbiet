"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "./Container";
import { NavLink } from "./NavLink";
import { NavDropdown } from "./NavDropdown";
import { LogoMark } from "./LogoMark";
import { MobileMenu } from "./MobileMenu";
import { PUBLIC_NAV } from "./navItems";
import { ActiveSectionContext } from "./scrollSpy";
import { cn } from "@/lib/cn";

export function Header() {
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    let rafId: number | null = null;

    const hashIds = PUBLIC_NAV
      .map((item) => {
        const i = item.href.indexOf("#");
        return i >= 0 ? item.href.slice(i + 1) : "";
      })
      .filter(Boolean);

    const compute = () => {
      rafId = null;

      const y = window.scrollY;
      const delta = y - lastY.current;
      if (y < 80) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }
      lastY.current = y;

      // Scroll spy — section is active when its top has crossed the 50% line
      // of the viewport. Pick the section whose top is nearest (but still
      // above) this line; fall back to any section whose body still overlaps it.
      const triggerY = window.innerHeight * 0.5;
      let best: string | null = null;
      let bestTop = -Infinity;
      for (const id of hashIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > 0) {
          if (rect.top > bestTop) {
            bestTop = rect.top;
            best = id;
          }
        }
      }
      setActiveSection((prev) => (prev === best ? prev : best));
    };

    const schedule = () => {
      if (rafId != null) return;
      rafId = requestAnimationFrame(compute);
    };

    // run a couple of frames after mount so layout is settled
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      if (rafId != null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <ActiveSectionContext.Provider value={activeSection}>
      <header
        className={cn(
          "sticky top-0 z-40 border-b border-accent-600/30 bg-accent-500 text-white shadow-md shadow-accent-500/20",
          "transition-transform duration-300 ease-in-out",
          hidden ? "-translate-y-full" : "translate-y-0"
        )}
      >
        <Container className="flex h-20 items-center justify-between gap-4">
          <LogoMark size="lg" />

          <nav className="hidden md:flex flex-1 items-center justify-center gap-6 lg:gap-10">
            {PUBLIC_NAV.map((item) =>
              item.children ? (
                <NavDropdown key={item.href} item={item} />
              ) : (
                <NavLink
                  key={item.href}
                  href={item.href}
                  exact={item.exact}
                  className="text-base font-medium"
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <MobileMenu />
        </Container>
      </header>
    </ActiveSectionContext.Provider>
  );
}

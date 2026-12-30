"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { IndiaClock } from "./IndiaClock";

const navItems = [
  { href: "/#work", match: "/work", label: "Work" },
  { href: "/visuals", match: "/visuals", label: "Visuals" },
  { href: "/notes", match: "/notes", label: "Notes" },
  { href: "/about", match: "/about", label: "About" },
  { href: "/inquire", match: "/inquire", label: "Inquire" },
];

const GALLERY_URL = "https://kalatmak-mosaic.vercel.app";
const BEHANCE_URL = "https://www.behance.net/preyasmistry";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [overForcedDark, setOverForcedDark] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setCompact((prev) => (prev ? y > 40 : y > 100));

      const sampleY = 40;
      const sections = document.querySelectorAll<HTMLElement>("[data-nav-theme]");
      let darkBand = false;
      sections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= sampleY && rect.bottom >= sampleY) {
          darkBand = el.dataset.navTheme === "dark";
        }
      });
      setOverForcedDark(darkBand);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const shellClass = overForcedDark
    ? "bg-charcoal/95 border-ivory/15 text-ivory"
    : "bg-canvas/95 border-fg/12 text-fg";

  const mutedText = overForcedDark
    ? "text-stone hover:text-ivory"
    : "text-fg-muted hover:text-fg";
  const accentText = overForcedDark ? "text-[#F0685A]" : "text-accent";
  const dividerClass = overForcedDark ? "bg-ivory/20" : "bg-fg/15";

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-[background-color,color,border-color] duration-300 ease-editorial ${shellClass}`}
    >
      {/* Smoothly collapsing top masthead row (pure CSS grid-template-rows, zero unmount flicker) */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-editorial ${
          compact ? "grid-rows-[0fr] opacity-0 pointer-events-none" : "grid-rows-[1fr] opacity-100"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-b border-current/12">
            <div className="mx-auto grid max-w-editorial grid-cols-3 items-center px-6 py-4 sm:px-10 sm:py-5">
              <div className="hidden sm:block">
                <IndiaClock className={overForcedDark ? "text-stone" : "text-fg-muted"} />
              </div>

              <Link
                href="/"
                className="col-span-2 font-display text-[1.75rem] font-medium leading-none tracking-[-0.035em] whitespace-nowrap transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent sm:col-span-1 sm:text-center sm:text-[2.1rem]"
                aria-label="Preyas Mistry — Home"
              >
                Preyas Mistry<span className={accentText}>.</span>
              </Link>

              <div className="flex items-center justify-end gap-2.5">
                <ThemeToggle />
                <button
                  type="button"
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-nav"
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-current/20 transition-colors hover:bg-current/10 md:hidden"
                >
                  {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Persistent navigation row (never unmounts — zero clutter or jump) */}
      <div className="mx-auto flex h-12 max-w-editorial items-center justify-between px-6 sm:px-10">
        {/* Compact wordmark smoothly fades in on scroll */}
        <Link
          href="/"
          className={`hidden font-display text-[1.15rem] font-medium tracking-[-0.03em] whitespace-nowrap transition-opacity duration-300 ease-editorial md:inline-block ${
            compact ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-label="Preyas Mistry — Home"
          tabIndex={compact ? 0 : -1}
        >
          Preyas Mistry<span className={accentText}>.</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const active =
              item.match === "/work"
                ? pathname.startsWith("/work")
                : pathname.startsWith(item.match);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`editorial-link text-[0.71rem] font-semibold uppercase tracking-[0.15em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
                  active ? "" : mutedText
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <span aria-hidden="true" className={`h-3.5 w-px ${dividerClass}`} />

          <a
            href={GALLERY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-[0.71rem] font-semibold uppercase tracking-[0.15em] underline underline-offset-4 transition-opacity duration-200 hover:opacity-80 ${accentText}`}
          >
            Art Gallery
          </a>

          <a
            href={BEHANCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-[0.71rem] font-semibold uppercase tracking-[0.15em] underline underline-offset-4 transition-opacity duration-200 hover:opacity-80 ${accentText}`}
          >
            Behance
          </a>
        </nav>

        {/* Right slot: toggle fades in only when masthead is collapsed */}
        <div
          className={`hidden items-center justify-end transition-opacity duration-300 ease-editorial md:flex md:min-w-[8rem] ${
            compact ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <ThemeToggle />
        </div>

        {/* Mobile compact bar */}
        <div className="flex w-full items-center justify-between md:hidden">
          <IndiaClock className={overForcedDark ? "text-stone" : "text-fg-muted"} />
          <div className="flex items-center gap-2">
            {compact && <ThemeToggle />}
            {compact && (
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-current/20"
              >
                {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`overflow-hidden border-t border-current/12 md:hidden ${shellClass}`}
          >
            <div className="flex flex-col px-6 py-5">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border-b border-current/10 py-3 font-display text-2xl"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={GALLERY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-fit items-center rounded-full border border-current/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] ${accentText}`}
                >
                  Art Gallery
                </a>
                <a
                  href={BEHANCE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-fit items-center rounded-full border border-current/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] ${accentText}`}
                >
                  Behance
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

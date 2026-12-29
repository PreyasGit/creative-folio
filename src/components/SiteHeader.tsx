"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { href: "/#work", match: "/work", label: "Work" },
  { href: "/visuals", match: "/visuals", label: "Visuals" },
  { href: "/notes", match: "/notes", label: "Notes" },
  { href: "/about", match: "/about", label: "About" },
  { href: "/inquire", match: "/inquire", label: "Inquire" },
];

const GALLERY_URL = "https://kalatmak-mosaic.vercel.app";
const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
      setCompact((prev) => (prev ? y > 56 : y > 110));

      const sampleY = 36;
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
  const accentText = overForcedDark ? "text-gold-bright" : "text-accent";
  const dividerClass = overForcedDark ? "bg-ivory/20" : "bg-fg/15";

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md transition-[background-color,color,border-color] duration-300 ease-editorial ${shellClass}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {!compact ? (
          <motion.div
            key="masthead"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
          >
            <div className="border-b border-current/12 transition-colors duration-300">
              <div className="mx-auto grid max-w-editorial grid-cols-3 items-center px-6 py-4 sm:px-10 sm:py-5">
                <span
                  className={`hidden text-[0.66rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300 sm:block ${
                    overForcedDark ? "text-stone" : "text-fg-muted"
                  }`}
                >
                  Surat, India · 2026
                </span>

                <Link
                  href="/"
                  className="col-span-2 font-display text-[1.85rem] leading-none tracking-[-0.02em] transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold sm:col-span-1 sm:text-center sm:text-[2.25rem]"
                  aria-label="Preyas Mistry — Home"
                >
                  Preyas Mistry<span className={accentText}>.</span>
                </Link>

                <div className="flex items-center justify-end gap-2.5 sm:gap-3">
                  <span
                    className={`hidden text-[0.66rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 md:inline ${accentText}`}
                  >
                    Available
                  </span>
                  <ThemeToggle />
                  <button
                    type="button"
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-nav"
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-current/20 transition-all duration-200 hover:bg-current/10 active:scale-95 md:hidden"
                  >
                    {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>

            <nav
              aria-label="Primary navigation"
              className="hidden border-b border-current/12 transition-colors duration-300 md:block"
            >
              <div className="mx-auto flex max-w-editorial items-center justify-center gap-8 px-6 py-3 sm:px-10">
                {navItems.map((item) => {
                  const active =
                    item.match === "/work"
                      ? pathname.startsWith("/work")
                      : pathname.startsWith(item.match);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`editorial-link text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
                        active ? "" : mutedText
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <span aria-hidden="true" className={`h-3.5 w-px transition-colors duration-300 ${dividerClass}`} />

                <a
                  href={GALLERY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`editorial-link text-[0.72rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4 transition-colors duration-200 ${accentText}`}
                >
                  Art Gallery
                </a>
              </div>
            </nav>
          </motion.div>
        ) : (
          <motion.div
            key="compact"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="border-b border-current/12 transition-colors duration-300"
          >
            <div className="mx-auto flex h-14 max-w-editorial items-center justify-between px-6 sm:px-10">
              <Link
                href="/"
                className="font-display text-lg tracking-[-0.02em] transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold sm:text-xl"
                aria-label="Preyas Mistry — Home"
              >
                Preyas Mistry<span className={accentText}>.</span>
              </Link>

              <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
                {navItems.map((item) => {
                  const active =
                    item.match === "/work"
                      ? pathname.startsWith("/work")
                      : pathname.startsWith(item.match);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`editorial-link text-[0.7rem] font-semibold uppercase tracking-[0.15em] transition-colors duration-200 ${
                        active ? "" : mutedText
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <span aria-hidden="true" className={`h-3.5 w-px transition-colors duration-300 ${dividerClass}`} />

                <a
                  href={GALLERY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-[0.7rem] font-semibold uppercase tracking-[0.15em] underline underline-offset-4 transition-opacity duration-200 hover:opacity-80 ${accentText}`}
                >
                  Art Gallery
                </a>

                <ThemeToggle />
              </nav>

              <div className="flex items-center gap-2 md:hidden">
                <ThemeToggle />
                <button
                  type="button"
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-nav"
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-current/20 transition-all duration-200 hover:bg-current/10 active:scale-95"
                >
                  {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className={`overflow-hidden border-b border-current/12 transition-colors duration-300 md:hidden ${shellClass}`}
          >
            <div className="flex flex-col px-6 py-5">
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                >
                  <Link
                    href={item.href}
                    className="block border-b border-current/10 py-3 font-display text-2xl transition-colors duration-200 hover:opacity-75"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <a
                href={GALLERY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-4 inline-flex w-fit items-center rounded-full border border-current/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200 hover:bg-current/10 ${accentText}`}
              >
                <span className="mr-1.5 font-gujarati">કલાત્મક</span> Mosaic Gallery
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

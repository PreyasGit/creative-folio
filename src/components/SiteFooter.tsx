"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUp, Check, Copy } from "lucide-react";
import { siteConfig } from "@/content/site";

export function SiteFooter() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="border-t border-fg/13 bg-canvas text-fg">
      <div className="mx-auto max-w-editorial px-6 pb-8 pt-14 sm:px-10 sm:pt-16">
        <div className="grid gap-12 md:grid-cols-12 md:items-start">
          {/* Left: Direct email + copy */}
          <div className="md:col-span-6">
            <p className="type-eyebrow text-accent">Get in touch</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-3 block w-fit font-display text-2xl font-medium tracking-[-0.025em] text-fg transition-colors hover:text-accent sm:text-3xl"
            >
              {siteConfig.email}
            </a>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-fg-muted">
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-full border border-fg/18 px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-fg-muted transition-colors hover:border-accent hover:text-fg"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-accent" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy email
                  </>
                )}
              </button>
              <span>{siteConfig.location} · IST</span>
            </div>
          </div>

          {/* Right: Two-column editorial directory */}
          <div className="grid grid-cols-2 gap-10 sm:gap-14 md:col-span-6 md:justify-self-end">
            <div>
              <p className="mb-3.5 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-fg-muted">
                Navigate
              </p>
              <ul className="space-y-2.5 text-sm text-fg-body">
                <li>
                  <Link href="/#work" className="editorial-link hover:text-fg">
                    Work
                  </Link>
                </li>
                <li>
                  <Link href="/visuals" className="editorial-link hover:text-fg">
                    Visuals
                  </Link>
                </li>
                <li>
                  <Link href="/notes" className="editorial-link hover:text-fg">
                    Notes
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="editorial-link hover:text-fg">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/inquire" className="editorial-link hover:text-fg">
                    Inquire
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-3.5 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-fg-muted">
                Elsewhere
              </p>
              <ul className="space-y-2.5 text-sm text-fg-body">
                <li>
                  <a
                    href="https://kalatmak-mosaic.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-accent hover:opacity-80"
                  >
                    Art Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.behance.net/preyasmistry"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-accent hover:opacity-80"
                  >
                    Behance
                  </a>
                </li>
                {siteConfig.socials
                  .filter((s) => s.label !== "Behance")
                  .map((s) => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link hover:text-fg"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Quiet bottom line */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-fg/13 pt-5 text-xs text-fg-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-medium text-fg transition-colors hover:text-accent"
          >
            <ArrowUp className="h-3 w-3" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}

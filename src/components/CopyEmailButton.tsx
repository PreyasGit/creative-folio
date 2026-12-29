"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { siteConfig } from "@/content/site";

export function CopyEmailButton({ dark = false }: { dark?: boolean }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-2 flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${siteConfig.email}`}
        className={`inline-flex items-center border-b pb-0.5 font-serif text-2xl transition-colors sm:text-[1.75rem] ${
          dark
            ? "border-gold text-ivory hover:text-gold"
            : "border-ink text-ink hover:border-terracotta hover:text-terracotta"
        }`}
      >
        {siteConfig.email}
      </a>
      <button
        type="button"
        onClick={copy}
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.68rem] uppercase tracking-[0.14em] transition-colors ${
          dark
            ? "border-ivory/25 text-stone hover:border-ivory hover:text-ivory"
            : "border-ink/20 text-muted hover:border-ink hover:text-ink"
        }`}
        aria-label="Copy email address"
      >
        {copied ? (
          <>
            <Check className={`h-3 w-3 ${dark ? "text-gold" : "text-olive"}`} />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" />
            Copy
          </>
        )}
      </button>
    </div>
  );
}

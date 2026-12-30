"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { siteConfig } from "@/content/site";

export function CopyEmailButton() {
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
        className="inline-flex items-center border-b border-fg pb-0.5 font-display text-2xl text-fg transition-colors hover:border-accent hover:text-accent sm:text-[1.75rem]"
      >
        {siteConfig.email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-1.5 rounded-full border border-fg/20 px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-fg-muted transition-colors hover:border-fg hover:text-fg"
        aria-label="Copy email address"
      >
        {copied ? (
          <>
            <Check className="h-3 w-3 text-accent" />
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

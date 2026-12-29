import type { Metadata } from "next";
import { VisualArchiveGrid } from "@/components/VisualArchiveGrid";

export const metadata: Metadata = {
  title: "Visual Index",
  description:
    "Curated polaroid catalogue of Preyas Mistry's real projects across strategy, social media, design, UI/UX, video, and digital art.",
};

export default function VisualsPage() {
  return (
    <div className="bg-canvas">
      <section className="pb-20 pt-12 sm:pt-16">
        <div className="mx-auto max-w-editorial px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-fg/15 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="type-eyebrow text-accent">
                Visual Index · Complete Project Directory
              </p>
              <h1 className="type-page-title mt-4 text-fg">
                Every real project, one index
              </h1>
            </div>
            <p className="type-body max-w-sm text-fg-muted">
              Framed as polaroid catalogue prints — click any card to jump directly
              to the full case study, Instagram feed, Behance archive, or live site.
            </p>
          </div>

          <div className="mt-10">
            <VisualArchiveGrid />
          </div>
        </div>
      </section>

      {/* Dedicated Art Gallery callout */}
      <section data-nav-theme="dark" className="bg-charcoal py-16 text-ivory sm:py-20">
        <div className="mx-auto flex max-w-editorial flex-col items-start justify-between gap-6 px-6 sm:px-10 md:flex-row md:items-center">
          <div>
            <p className="type-eyebrow text-gold-bright">Original Artworks</p>
            <h2 className="type-section-title mt-2 text-ivory">
              Looking for paintings &amp; studies?
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-stone">
              All original personal artwork lives inside its own quiet gallery room —
              kept separate from client &amp; strategy work.
            </p>
          </div>
          <a
            href="https://kalatmak-mosaic.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full bg-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-gold-bright"
          >
            Enter <span className="font-gujarati">કલાત્મક</span> Mosaic
          </a>
        </div>
      </section>
    </div>
  );
}

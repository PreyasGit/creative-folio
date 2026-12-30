import type { Metadata } from "next";
import { VisualArchiveGrid } from "@/components/VisualArchiveGrid";

export const metadata: Metadata = {
  title: "Visual Index",
  description:
    "Selected projects by Preyas Mistry — framed cleanly and linked directly to each case study or live site.",
};

export default function VisualsPage() {
  return (
    <div className="bg-canvas pb-20 pt-12 sm:pt-16">
      <div className="mx-auto max-w-editorial px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="type-eyebrow text-accent">Visual Index</p>
            <h1 className="type-page-title mt-2 text-fg">All projects</h1>
          </div>
          <a
            href="https://kalatmak-mosaic.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-xs font-semibold uppercase tracking-[0.14em] text-accent"
          >
            Original artworks in <span className="font-gujarati font-normal">કલાત્મક</span> Mosaic
          </a>
        </div>

        <VisualArchiveGrid />
      </div>
    </div>
  );
}

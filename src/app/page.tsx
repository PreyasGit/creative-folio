import Link from "next/link";
import { notes } from "@/content/notes";
import { EditorialReveal } from "@/components/MotionPrimitives";
import { HeroSection } from "@/components/HeroSection";
import { WorkShowcase } from "@/components/WorkShowcase";
import { EcosystemSection } from "@/components/EcosystemSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <WorkShowcase />

      {/* Notes — Compact List */}
      <section className="bg-alt py-16 sm:py-24">
        <div className="mx-auto max-w-editorial px-6 sm:px-10">
          <EditorialReveal>
            <div className="flex items-end justify-between gap-4 border-b border-fg/15 pb-6">
              <div>
                <p className="type-eyebrow text-accent">Notes</p>
                <h2 className="type-section-title mt-2 text-fg">
                  Writing &amp; thinking
                </h2>
              </div>
              <Link
                href="/notes"
                className="editorial-link shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-fg hover:text-accent"
              >
                All notes
              </Link>
            </div>
          </EditorialReveal>

          <div className="mt-5 space-y-2.5">
            {notes.map((note, idx) => (
              <EditorialReveal key={note.slug} delay={idx * 0.04}>
                <Link
                  href={`/notes/${note.slug}`}
                  className="group grid gap-2 rounded-2xl border border-fg/10 bg-card px-6 py-5 transition-colors duration-200 hover:border-fg/35 md:grid-cols-12 md:items-center"
                >
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-fg-muted md:col-span-2">
                    {note.number} · {note.category}
                  </span>
                  <h3 className="font-display text-xl font-medium leading-snug text-fg transition-colors group-hover:text-accent md:col-span-8">
                    {note.title}
                  </h3>
                  <span className="text-xs text-fg-muted md:col-span-2 md:text-right">
                    {note.readTime}
                  </span>
                </Link>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Wider Ecosystem */}
      <section className="bg-canvas pb-20 pt-4 sm:pb-28">
        <div className="mx-auto max-w-editorial px-6 sm:px-10">
          <EcosystemSection />
        </div>
      </section>
    </>
  );
}

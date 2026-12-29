import Link from "next/link";
import { siteConfig } from "@/content/site";
import { visuals } from "@/content/visuals";
import { notes } from "@/content/notes";
import { EditorialReveal, HairlineRule } from "@/components/MotionPrimitives";
import { WorkShowcase } from "@/components/WorkShowcase";

export default function HomePage() {
  const teaserVisuals = visuals.slice(0, 4);

  return (
    <>
      {/* 1. Editorial Hero */}
      <section className="relative bg-canvas pb-16 pt-12 sm:pb-24 sm:pt-20">
        <div className="mx-auto max-w-editorial px-6 sm:px-10">
          <EditorialReveal y={10} delay={0.02}>
            <div className="flex flex-wrap items-center justify-between gap-4 text-fg-muted">
              <span className="type-meta inline-flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-olive" aria-hidden="true" />
                {siteConfig.availability}
              </span>
              <span className="type-meta">{siteConfig.location} · Creative Portfolio 2026</span>
            </div>
          </EditorialReveal>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <EditorialReveal y={16} delay={0.08} className="lg:col-span-8">
              <p className="type-eyebrow text-accent">
                {siteConfig.hero.eyebrow}
              </p>
              <h1 className="type-hero mt-5 text-fg">
                {siteConfig.hero.headline}
                <br />
                <span className="text-fg-muted">
                  {siteConfig.hero.headlineItalic}
                </span>
              </h1>
            </EditorialReveal>

            <EditorialReveal y={16} delay={0.16} className="lg:col-span-4 lg:pb-2">
              <p className="type-body text-fg-body">
                {siteConfig.hero.subcopy}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Link
                  href="#work"
                  className="inline-flex items-center rounded-full bg-fg px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-canvas transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:opacity-90 active:translate-y-0"
                >
                  Explore work
                </Link>
                <Link
                  href="/inquire"
                  className="editorial-link text-xs font-semibold uppercase tracking-[0.14em] text-fg hover:text-accent"
                >
                  Start a conversation
                </Link>
              </div>
            </EditorialReveal>
          </div>

          {/* Quiet discipline index strip */}
          <HairlineRule className="mt-14 sm:mt-20" delay={0.18} />
          <EditorialReveal y={8} delay={0.22}>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-fg-muted">
              {siteConfig.disciplines.map((d, i) => (
                <span key={d} className="inline-flex items-center gap-6">
                  <span>{d}</span>
                  {i < siteConfig.disciplines.length - 1 && (
                    <span aria-hidden="true" className="text-gold">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 2. Selected Work (Filterable Polaroid Case Studies) */}
      <WorkShowcase />

      {/* 3. Visual Index Strip — Dark Polaroid Band */}
      <section data-nav-theme="dark" className="bg-charcoal py-20 text-ivory sm:py-28">
        <div className="mx-auto max-w-editorial px-6 sm:px-10">
          <EditorialReveal>
            <div className="flex flex-col justify-between gap-6 border-b border-ivory/15 pb-8 sm:flex-row sm:items-end">
              <div>
                <p className="type-eyebrow text-gold-bright">
                  Visual Index · Direct Project Links
                </p>
                <h2 className="type-section-title mt-3 text-ivory">
                  Real work, framed cleanly
                </h2>
              </div>
              <Link
                href="/visuals"
                className="editorial-link shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-ivory hover:text-gold-bright"
              >
                Open full index ({visuals.length})
              </Link>
            </div>
          </EditorialReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teaserVisuals.map((item, idx) => {
              const cardInner = (
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-ivory/15 bg-charcoal-soft p-3.5 pb-5 shadow-[0_14px_30px_-20px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-1 hover:border-gold-bright/60">
                  <div className="rounded-lg border border-ivory/10 bg-[#151412] p-4">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gold-bright">
                      {item.index} · {item.category}
                    </p>
                    <h3 className="mt-4 font-display text-xl font-normal leading-snug text-ivory transition-colors group-hover:text-gold-bright">
                      {item.gujaratiTitle && (
                        <span className="mr-1.5 font-gujarati">{item.gujaratiTitle}</span>
                      )}
                      {item.title.split(" — ")[0]}
                    </h3>
                    <p className="mt-2 text-[0.7rem] text-stone/80">
                      {item.highlight ?? item.year}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-1 flex-col justify-between px-1">
                    <p className="text-xs leading-relaxed text-stone">
                      {item.caption}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-ivory/12 pt-3 text-[0.65rem] uppercase tracking-[0.14em] text-stone/85">
                      <span>{item.sourceLabel}</span>
                      <span className="font-semibold text-ivory group-hover:text-gold-bright">
                        {item.ctaLabel}
                      </span>
                    </div>
                  </div>
                </div>
              );

              return (
                <EditorialReveal key={item.id} delay={idx * 0.06} className="h-full">
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full"
                    >
                      {cardInner}
                    </a>
                  ) : (
                    <Link href={item.href} className="block h-full">
                      {cardInner}
                    </Link>
                  )}
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Notes & Creative Thinking (Writing Showcase) */}
      <section className="bg-alt py-20 sm:py-28">
        <div className="mx-auto max-w-editorial px-6 sm:px-10">
          <EditorialReveal>
            <div className="flex flex-col justify-between gap-6 border-b border-fg/15 pb-8 sm:flex-row sm:items-end">
              <div>
                <p className="type-eyebrow text-accent">
                  Notes &amp; Thinking
                </p>
                <h2 className="type-section-title mt-3 text-fg">
                  Writing on strategy, taste &amp; creative ops
                </h2>
              </div>
              <Link
                href="/notes"
                className="editorial-link shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-fg hover:text-accent"
              >
                All essays
              </Link>
            </div>
          </EditorialReveal>

          <div className="mt-6 space-y-3">
            {notes.map((note, idx) => (
              <EditorialReveal key={note.slug} delay={idx * 0.05}>
                <Link
                  href={`/notes/${note.slug}`}
                  className="group grid gap-4 rounded-2xl border border-fg/12 bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-fg/35 md:grid-cols-12 md:items-baseline sm:p-7"
                >
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-fg-muted md:col-span-2">
                    {note.number} · {note.category}
                  </span>
                  <div className="md:col-span-8">
                    <h3 className="font-display text-2xl font-normal leading-snug tracking-[-0.015em] text-fg transition-colors group-hover:text-accent">
                      {note.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-body">
                      {note.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center text-xs text-fg-muted md:col-span-2 md:justify-end">
                    <span>{note.readTime}</span>
                  </div>
                </Link>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Capabilities & Ecosystem */}
      <section className="bg-canvas py-20 sm:py-28">
        <div className="mx-auto max-w-editorial px-6 sm:px-10">
          <EditorialReveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="type-eyebrow text-olive">
                  What I Bring
                </p>
                <h2 className="type-section-title mt-3 text-fg">
                  From blank page to shipped work.
                </h2>
                <p className="type-body mt-5 text-fg-body">
                  Useful whether you need one sharp strategist to lead creative
                  direction, a writer who thinks visually, or a hands-on maker who
                  can bridge brand, content, and code.
                </p>
                <Link
                  href="/about"
                  className="editorial-link mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-fg hover:text-accent"
                >
                  More about my background
                </Link>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
                {siteConfig.capabilities.map((cap) => (
                  <div
                    key={cap.number}
                    className="rounded-2xl border border-fg/12 bg-card p-6 sm:p-7"
                  >
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-accent">
                      {cap.number}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-normal leading-snug text-fg">
                      {cap.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-fg-body">
                      {cap.summary}
                    </p>
                    <ul className="mt-5 space-y-1.5 border-t border-fg/10 pt-4 text-xs text-fg-muted">
                      {cap.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </EditorialReveal>

          {/* Other Rooms / Ecosystem */}
          <HairlineRule className="mt-20 sm:mt-24" />
          <div className="mt-10">
            <p className="type-eyebrow text-fg-muted">
              The Wider Ecosystem
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {siteConfig.ecosystem.map((room) => (
                <a
                  key={room.href}
                  href={room.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="polaroid group flex flex-col justify-between p-6"
                >
                  <div>
                    <p
                      className={`text-[0.65rem] font-semibold uppercase tracking-[0.18em] ${
                        room.accent === "terracotta"
                          ? "text-accent"
                          : room.accent === "olive"
                            ? "text-olive"
                            : "text-gold"
                      }`}
                    >
                      {room.label}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-normal text-fg transition-colors group-hover:text-accent">
                      {room.gujaratiPrefix && (
                        <span className="mr-1.5 font-gujarati">
                          {room.gujaratiPrefix}
                        </span>
                      )}
                      {room.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-body">
                      {room.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-fg/10 pt-3 text-xs text-fg-muted">
                    <span className="truncate">{room.urlDisplay}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

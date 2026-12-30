import Link from "next/link";
import { siteConfig } from "@/content/site";
import { EditorialReveal, HairlineRule } from "./MotionPrimitives";

export function HeroSection() {
  return (
    <section className="relative bg-canvas pb-14 pt-14 sm:pb-20 sm:pt-20">
      <div className="mx-auto max-w-editorial px-6 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <EditorialReveal y={14} delay={0.04} className="lg:col-span-8">
            <h1 className="type-hero text-fg">
              {siteConfig.hero.headline}
              <br />
              <span className="text-accent">
                {siteConfig.hero.headlineItalic}
              </span>
            </h1>
          </EditorialReveal>

          <EditorialReveal y={14} delay={0.1} className="lg:col-span-4 lg:pb-1">
            <p className="type-body text-fg-body">
              {siteConfig.hero.subcopy}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Link
                href="#work"
                className="inline-flex items-center rounded-full bg-accent px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-opacity duration-200 hover:opacity-90 dark:text-charcoal"
              >
                Work
              </Link>
              <Link
                href="/inquire"
                className="editorial-link text-xs font-semibold uppercase tracking-[0.14em] text-fg hover:text-accent"
              >
                Inquire
              </Link>
            </div>
          </EditorialReveal>
        </div>

        <HairlineRule className="mt-14 sm:mt-16" delay={0.14} />
        <EditorialReveal y={6} delay={0.18}>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-fg-muted">
            {siteConfig.disciplines.map((d, i) => (
              <span key={d} className="inline-flex items-center gap-5">
                <span>{d}</span>
                {i < siteConfig.disciplines.length - 1 && (
                  <span aria-hidden="true" className="text-accent">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}

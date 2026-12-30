import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { EditorialReveal } from "@/components/MotionPrimitives";
import { EcosystemSection } from "@/components/EcosystemSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Preyas Mistry — creative strategist, designer, video editor, and digital artist based in Surat, India.",
};

export default function AboutPage() {
  return (
    <div className="bg-canvas pb-20 pt-12 sm:pt-16">
      <div className="mx-auto max-w-editorial px-6 sm:px-10">
        <p className="type-eyebrow text-accent">About · {siteConfig.location}</p>
        <h1 className="type-page-title mt-3 max-w-3xl text-fg">
          Thinker in the brief.
          <br />
          <span className="text-accent">Maker in the frame.</span>
        </h1>

        <p className="type-body mt-7 max-w-2xl text-fg-body">
          {siteConfig.hero.subcopy} {siteConfig.aboutStory[0]}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link
            href="/inquire"
            className="inline-flex items-center rounded-full bg-accent px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-opacity hover:opacity-90 dark:text-charcoal"
          >
            Inquire
          </Link>
          <a
            href={`mailto:${siteConfig.email}`}
            className="editorial-link text-xs font-semibold uppercase tracking-[0.14em] text-fg hover:text-accent"
          >
            {siteConfig.email}
          </a>
        </div>

        {/* Experience */}
        <EditorialReveal className="mt-16 border-t border-fg/15 pt-12">
          <p className="type-eyebrow text-accent">Experience</p>
          <div className="mt-6 space-y-2.5">
            {siteConfig.experienceHighlights.map((exp) => (
              <div
                key={exp.role}
                className="grid gap-2 rounded-2xl border border-fg/12 bg-card px-6 py-4 md:grid-cols-12 md:items-baseline"
              >
                <span className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-fg-muted md:col-span-3">
                  {exp.period}
                </span>
                <div className="md:col-span-4">
                  <p className="font-display text-base font-medium text-fg">
                    {exp.role}
                  </p>
                  <p className="text-xs text-accent">{exp.org}</p>
                </div>
                <p className="text-sm text-fg-body md:col-span-5">{exp.note}</p>
              </div>
            ))}
          </div>
        </EditorialReveal>

        {/* Tools */}
        <EditorialReveal className="mt-14 border-t border-fg/15 pt-12">
          <p className="type-eyebrow text-accent">Tools</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {siteConfig.toolGroups.flatMap((g) => g.tools).map((tool) => (
              <li
                key={tool}
                className="rounded-full border border-fg/15 bg-card px-3.5 py-1.5 text-xs text-fg"
              >
                {tool}
              </li>
            ))}
          </ul>
        </EditorialReveal>

        <EcosystemSection />
      </div>
    </div>
  );
}

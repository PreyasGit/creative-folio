import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { EditorialReveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Preyas Mistry — multidisciplinary creative strategist, writer, designer, video editor, and creative technologist based in Surat, India.",
};

export default function AboutPage() {
  return (
    <div className="bg-canvas">
      <section className="pb-20 pt-12 sm:pt-16">
        <div className="mx-auto max-w-editorial px-6 sm:px-10">
          <p className="type-eyebrow text-accent">
            About · {siteConfig.location}
          </p>
          <h1 className="type-page-title mt-4 max-w-4xl text-fg">
            Thinker in the brief. <br />
            <span className="text-fg-muted">Maker in the frame.</span>
          </h1>

          <div className="mt-12 grid gap-12 border-t border-fg/15 pt-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="type-lead text-fg">
                {siteConfig.aboutLead}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/inquire"
                  className="inline-flex items-center rounded-full bg-fg px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-canvas transition-opacity hover:opacity-85"
                >
                  Work together
                </Link>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="editorial-link self-center text-xs font-semibold uppercase tracking-[0.14em] text-fg hover:text-accent"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="space-y-5 text-[0.98rem] leading-[1.78] text-fg-body lg:col-span-7">
              {siteConfig.aboutStory.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Snapshot */}
      <section className="bg-alt py-20 sm:py-24">
        <div className="mx-auto max-w-editorial px-6 sm:px-10">
          <EditorialReveal>
            <p className="type-eyebrow text-olive">
              Selected Experience
            </p>
            <h2 className="type-section-title mt-3 text-fg">
              Where the creative &amp; technical met
            </h2>

            <div className="mt-10 space-y-3">
              {siteConfig.experienceHighlights.map((exp) => (
                <div
                  key={exp.role}
                  className="grid gap-3 rounded-2xl border border-fg/12 bg-card p-6 md:grid-cols-12 md:items-baseline"
                >
                  <span className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-fg-muted md:col-span-3">
                    {exp.period}
                  </span>
                  <div className="md:col-span-4">
                    <p className="font-display text-xl text-fg">{exp.role}</p>
                    <p className="text-xs font-medium text-accent">{exp.org}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-fg-body md:col-span-5">
                    {exp.note}
                  </p>
                </div>
              ))}
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Toolkit */}
      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto max-w-editorial px-6 sm:px-10">
          <EditorialReveal>
            <p className="type-eyebrow text-accent">
              Toolbar
            </p>
            <h2 className="type-section-title mt-3 text-fg">
              Tools across strategy, craft &amp; code
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {siteConfig.toolGroups.map((group) => (
                <div
                  key={group.label}
                  className="rounded-2xl border border-fg/12 bg-card p-6"
                >
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-fg-muted">
                    {group.label}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-full border border-fg/15 bg-canvas px-3.5 py-1.5 text-xs text-fg"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </EditorialReveal>

          {/* Other Rooms */}
          <div className="mt-20 grid gap-6 border-t border-fg/15 pt-14 md:grid-cols-3">
            {siteConfig.ecosystem.map((room) => (
              <a
                key={room.href}
                href={room.href}
                target="_blank"
                rel="noopener noreferrer"
                className="polaroid group p-6"
              >
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-fg-muted">
                  {room.label}
                </p>
                <h3 className="mt-2 font-display text-2xl text-fg group-hover:text-accent">
                  {room.gujaratiPrefix && (
                    <span className="mr-1.5 font-gujarati">{room.gujaratiPrefix}</span>
                  )}
                  {room.title}
                </h3>
                <p className="mt-2 text-sm text-fg-body">{room.description}</p>
                <span className="mt-5 inline-flex items-center text-xs font-medium text-fg-muted">
                  {room.urlDisplay}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

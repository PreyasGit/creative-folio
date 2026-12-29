import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug, getNextProject } from "@/content/projects";
import { ReadingProgress, EditorialReveal } from "@/components/MotionPrimitives";
import { ProjectCover } from "@/components/ProjectCover";
import { ChapterPlate } from "@/components/ChapterPlate";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.gujaratiTitle
      ? `${project.gujaratiTitle} ${project.title}`
      : project.title,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);

  return (
    <article>
      <ReadingProgress color={project.accent} />

      {/* Hero Header */}
      <header className="bg-canvas pb-14 pt-10 sm:pb-20 sm:pt-14">
        <div className="mx-auto max-w-editorial px-6 sm:px-10">
          <Link
            href="/#work"
            className="editorial-link text-xs uppercase tracking-[0.16em] text-fg-muted hover:text-fg"
          >
            Back to selected work
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 text-[0.7rem] uppercase tracking-[0.18em]">
                <span className="text-accent">Case Study {project.index}</span>
                <span className="text-fg/25">/</span>
                <span className="rounded-full border border-fg/20 bg-alt px-3 py-0.5 text-fg">
                  {project.badge}
                </span>
              </div>

              <h1 className="type-hero mt-5 text-fg">
                {project.gujaratiTitle && (
                  <span className="mr-3 font-gujarati">{project.gujaratiTitle}</span>
                )}
                {project.title}
              </h1>

              <p className="mt-5 max-w-2xl font-sans text-lg leading-relaxed text-fg-body sm:text-xl">
                {project.subtitle}
              </p>
            </div>

            <div className="lg:col-span-4 lg:justify-self-end">
              {project.externalUrl && (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-fg px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-canvas transition-opacity hover:opacity-85"
                >
                  {project.externalLabel ?? "Open live project"}
                </a>
              )}
            </div>
          </div>

          {/* Metadata Strip */}
          <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-fg/15 py-6 sm:grid-cols-4">
            <div>
              <dt className="text-[0.66rem] uppercase tracking-[0.18em] text-fg-muted">
                Context
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-fg">{project.client}</dd>
            </div>
            <div>
              <dt className="text-[0.66rem] uppercase tracking-[0.18em] text-fg-muted">
                Role
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-fg">{project.role}</dd>
            </div>
            <div>
              <dt className="text-[0.66rem] uppercase tracking-[0.18em] text-fg-muted">
                Year
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-fg">{project.year}</dd>
            </div>
            <div>
              <dt className="text-[0.66rem] uppercase tracking-[0.18em] text-fg-muted">
                Tools
              </dt>
              <dd className="mt-1.5 text-sm text-fg-body">
                {project.tools.join(" · ")}
              </dd>
            </div>
          </dl>

          {/* Hero Polaroid Visual Plate */}
          <div className="polaroid mt-10 p-3.5 sm:p-5">
            <div className="overflow-hidden rounded-lg border border-fg/10">
              <ProjectCover project={project} />
            </div>
          </div>
        </div>
      </header>

      {/* Alternating Editorial Chapters */}
      {project.chapters.map((chapter) => {
        const isDark = chapter.theme === "dark";
        const isCream = chapter.theme === "cream";
        const bandClass = isDark
          ? "bg-charcoal text-ivory"
          : isCream
            ? "bg-alt text-fg"
            : "bg-canvas text-fg";

        return (
          <section
            key={chapter.number}
            data-nav-theme={isDark ? "dark" : "light"}
            className={`${bandClass} py-20 sm:py-28`}
          >
            <div className="mx-auto max-w-editorial px-6 sm:px-10">
              <EditorialReveal>
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-3">
                    <p
                      className={`font-display text-5xl leading-none sm:text-6xl ${
                        isDark ? "text-gold-bright" : "text-fg/20"
                      }`}
                    >
                      {chapter.number}
                    </p>
                    <p
                      className={`mt-3 text-xs uppercase tracking-[0.2em] ${
                        isDark ? "text-stone" : "text-fg-muted"
                      }`}
                    >
                      {chapter.eyebrow}
                    </p>
                  </div>

                  <div className="lg:col-span-9">
                    <h2 className="max-w-3xl font-display text-3xl font-normal leading-[1.12] tracking-[-0.015em] sm:text-4xl lg:text-[2.5rem]">
                      {chapter.title}
                    </h2>

                    <div className="mt-7 max-w-2xl space-y-5">
                      {chapter.paragraphs.map((p, i) => (
                        <p
                          key={i}
                          className={`text-[0.98rem] leading-[1.76] ${
                            isDark ? "text-stone" : "text-fg-body"
                          }`}
                        >
                          {p}
                        </p>
                      ))}
                    </div>

                    {chapter.callout && (
                      <blockquote
                        className={`mt-9 max-w-2xl rounded-r-xl border-l-2 pl-6 py-2 ${
                          isDark ? "border-gold-bright" : "border-accent"
                        }`}
                      >
                        <p
                          className={`text-[0.68rem] uppercase tracking-[0.2em] ${
                            isDark ? "text-gold-bright" : "text-accent"
                          }`}
                        >
                          {chapter.callout.label}
                        </p>
                        <p className="mt-2 font-display text-2xl leading-snug sm:text-[1.65rem]">
                          &ldquo;{chapter.callout.quote}&rdquo;
                        </p>
                      </blockquote>
                    )}

                    {chapter.bullets && (
                      <ul className="mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
                        {chapter.bullets.map((b, i) => (
                          <li
                            key={i}
                            className={`flex gap-3 rounded-xl border p-4 text-sm leading-relaxed ${
                              isDark
                                ? "border-ivory/15 bg-charcoal-soft text-ivory/90"
                                : "border-fg/12 bg-card text-fg-body"
                            }`}
                          >
                            <span
                              className={`mt-0.5 text-xs font-semibold ${
                                isDark ? "text-gold-bright" : "text-accent"
                              }`}
                            >
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {chapter.triad && (
                      <div className="mt-10 grid gap-4 sm:grid-cols-3">
                        {chapter.triad.map((item) => (
                          <div
                            key={item.label}
                            className={`rounded-2xl border p-6 ${
                              isDark
                                ? "border-ivory/15 bg-charcoal-soft text-ivory"
                                : "border-fg/12 bg-card text-fg"
                            }`}
                          >
                            <p
                              className={`text-[0.68rem] font-semibold uppercase tracking-[0.2em] ${
                                isDark ? "text-gold-bright" : "text-accent"
                              }`}
                            >
                              {item.label}
                            </p>
                            <p
                              className={`mt-3 text-sm leading-relaxed ${
                                isDark ? "text-stone" : "text-fg-body"
                              }`}
                            >
                              {item.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {chapter.toolbar && (
                      <div className="mt-10 grid gap-8 border-t border-fg/15 pt-8 sm:grid-cols-2">
                        {chapter.toolbar.map((group) => (
                          <div key={group.group}>
                            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-fg-muted">
                              {group.group}
                            </p>
                            <ul className="mt-4 space-y-3">
                              {group.items.map((tool) => (
                                <li
                                  key={tool.name}
                                  className="flex items-baseline justify-between gap-4 rounded-xl border border-fg/10 bg-card px-4 py-3"
                                >
                                  <span className="font-display text-lg text-fg">
                                    {tool.name}
                                  </span>
                                  <span className="text-right text-xs text-fg-muted">
                                    {tool.role}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}

                    {chapter.copyBank && (
                      <div className="mt-10 space-y-4">
                        {chapter.copyBank.map((sample) => (
                          <div
                            key={sample.type}
                            className={`rounded-2xl border p-6 ${
                              isDark
                                ? "border-ivory/15 bg-charcoal-soft"
                                : "border-fg/12 bg-card"
                            }`}
                          >
                            <p
                              className={`text-[0.66rem] font-semibold uppercase tracking-[0.2em] ${
                                isDark ? "text-gold-bright" : "text-accent"
                              }`}
                            >
                              {sample.type}
                            </p>
                            <p className="mt-2 font-display text-2xl leading-snug">
                              &ldquo;{sample.line}&rdquo;
                            </p>
                            <p
                              className={`mt-2.5 text-xs ${
                                isDark ? "text-stone" : "text-fg-muted"
                              }`}
                            >
                              {sample.note}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {chapter.pipeline && (
                      <div className="mt-10 space-y-3">
                        {chapter.pipeline.map((stage) => (
                          <div
                            key={stage.step}
                            className="grid gap-3 rounded-2xl border border-fg/12 bg-card p-5 sm:grid-cols-12 sm:items-baseline"
                          >
                            <span className="text-xs font-semibold text-olive sm:col-span-1">
                              {stage.step}
                            </span>
                            <div className="sm:col-span-3">
                              <p className="font-display text-lg text-fg">{stage.title}</p>
                              <p className="text-[0.68rem] uppercase tracking-[0.14em] text-fg-muted">
                                {stage.owner}
                              </p>
                            </div>
                            <p className="text-sm text-fg-body sm:col-span-4">
                              <span className="text-xs uppercase tracking-[0.12em] text-fg-muted">
                                Output:{" "}
                              </span>
                              {stage.output}
                            </p>
                            <p className="text-xs text-fg-muted sm:col-span-4">
                              Gate: {stage.check}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {chapter.metrics && (
                      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {chapter.metrics.map((m) => (
                          <div
                            key={m.label}
                            className={`rounded-2xl border p-6 ${
                              isDark
                                ? "border-ivory/15 bg-charcoal-soft"
                                : "border-fg/15 bg-card"
                            }`}
                          >
                            <p
                              className={`font-display text-4xl font-normal leading-none ${
                                isDark ? "text-gold-bright" : "text-fg"
                              }`}
                            >
                              {m.value}
                            </p>
                            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em]">
                              {m.label}
                            </p>
                            <p
                              className={`mt-1 text-xs ${
                                isDark ? "text-stone/80" : "text-fg-muted"
                              }`}
                            >
                              {m.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {chapter.palette && (
                      <div className="mt-10 flex flex-wrap gap-5">
                        {chapter.palette.map((swatch) => (
                          <div key={swatch.hex} className="flex items-center gap-3">
                            <span
                              className="h-9 w-9 rounded-full border border-current/20"
                              style={{ backgroundColor: swatch.hex }}
                              aria-hidden="true"
                            />
                            <div>
                              <p className="text-xs font-medium">{swatch.name}</p>
                              <p
                                className={`text-[0.68rem] uppercase ${
                                  isDark ? "text-stone" : "text-muted"
                                }`}
                              >
                                {swatch.hex}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {chapter.plateKind && (
                      <ChapterPlate
                        kind={chapter.plateKind}
                        caption={chapter.plateCaption}
                        dark={isDark}
                      />
                    )}
                  </div>
                </div>
              </EditorialReveal>
            </div>
          </section>
        );
      })}

      {/* Next Project Link */}
      <section className="border-t border-fg/15 bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-editorial px-6 sm:px-10">
          <p className="text-[0.7rem] uppercase tracking-[0.2em] text-fg-muted">
            Next Case Study
          </p>
          <Link
            href={`/work/${next.slug}`}
            className="group mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <h2 className="font-display text-4xl font-normal tracking-[-0.02em] text-fg transition-colors group-hover:text-accent sm:text-5xl">
              {next.gujaratiTitle && (
                <span className="mr-2 font-gujarati">{next.gujaratiTitle}</span>
              )}
              {next.title}
            </h2>
            <span className="editorial-link text-xs font-semibold uppercase tracking-[0.16em] text-fg group-hover:text-accent">
              Read {next.index}
            </span>
          </Link>
        </div>
      </section>
    </article>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  projects,
  projectCategories,
  type ProjectCategory,
} from "@/content/projects";
import { ProjectCover } from "./ProjectCover";

const badgeStyles: Record<string, string> = {
  "Client Case Study": "border-gold/45 text-gold bg-gold/10",
  "Living Project": "border-accent/40 text-accent bg-accent/10",
  "Concept Study": "border-fg/20 text-fg bg-alt",
  "System Study": "border-olive/45 text-olive bg-olive/10",
  "Hackathon Finalist": "border-olive/45 text-olive bg-olive/10",
};

export function WorkShowcase() {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(active));

  return (
    <section id="work" className="scroll-mt-24 bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-editorial px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-fg/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="type-eyebrow text-accent">
              Selected Work · 01 — {String(projects.length).padStart(2, "0")}
            </p>
            <h2 className="type-section-title mt-3 text-fg">
              Case studies &amp; creative systems
            </h2>
          </div>

          <p className="type-body max-w-sm text-fg-muted">
            Every piece is labelled honestly — combining real client work, living
            personal direction, self-initiated strategy briefs, and operational craft.
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="mt-8 flex flex-wrap gap-2"
        >
          {projectCategories.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActive(cat)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-[0.04em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
                  isActive ? "text-canvas" : "text-fg-muted hover:text-fg"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-fg"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Polaroid Project Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group polaroid flex flex-col ${
                  idx === 0 && active === "All"
                    ? "md:col-span-2 md:grid md:grid-cols-12 md:items-center md:gap-8 md:p-4 md:pr-8"
                    : ""
                }`}
              >
                <Link
                  href={`/work/${project.slug}`}
                  className={`block overflow-hidden rounded-lg border border-fg/10 ${
                    idx === 0 && active === "All" ? "md:col-span-7" : ""
                  }`}
                >
                  <ProjectCover project={project} />
                </Link>

                <div
                  className={`mt-5 flex flex-1 flex-col px-1.5 ${
                    idx === 0 && active === "All" ? "md:col-span-5 md:mt-0 md:px-0" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-fg-muted">
                        {project.index}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[0.64rem] font-semibold uppercase tracking-[0.08em] ${
                          badgeStyles[project.badge] ?? badgeStyles["Concept Study"]
                        }`}
                      >
                        {project.badge}
                      </span>
                    </div>
                    <span className="text-xs text-fg-muted">{project.year}</span>
                  </div>

                  <h3
                    className={`mt-3 font-display font-normal leading-[1.1] tracking-[-0.015em] text-fg ${
                      idx === 0 && active === "All"
                        ? "text-3xl sm:text-[2.25rem]"
                        : "text-2xl sm:text-[1.7rem]"
                    }`}
                  >
                    <Link
                      href={`/work/${project.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {project.gujaratiTitle && (
                        <span className="mr-2 font-gujarati font-normal">
                          {project.gujaratiTitle}
                        </span>
                      )}
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-fg-body">
                    {project.summary}
                  </p>

                  {project.headlineMetric && (
                    <div className="mt-5 flex items-baseline gap-2.5 border-t border-fg/12 pt-4">
                      <span className="font-display text-xl text-fg">
                        {project.headlineMetric.value}
                      </span>
                      <span className="text-xs text-fg-muted">
                        {project.headlineMetric.label}
                      </span>
                    </div>
                  )}

                  <div className="mt-5 flex items-center justify-between gap-4 pt-1">
                    <span className="text-[0.68rem] font-medium uppercase tracking-[0.12em] text-fg-muted">
                      {project.categories.slice(0, 2).join(" · ")}
                    </span>
                    <Link
                      href={`/work/${project.slug}`}
                      className="editorial-link shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-fg transition-colors hover:text-accent"
                    >
                      Read study
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

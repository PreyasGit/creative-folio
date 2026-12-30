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

export function WorkShowcase() {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(active));

  return (
    <section id="work" className="scroll-mt-24 bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-editorial px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-fg/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="type-eyebrow text-accent">Selected Work</p>
            <h2 className="type-section-title mt-2 text-fg">
              Case studies &amp; systems
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap gap-1.5"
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
                  className={`relative rounded-full px-3.5 py-1.5 text-[0.72rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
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
        </div>

        {/* Uniform Polaroid Project Grid */}
        <div className="mt-10 grid gap-7 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.03,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group polaroid flex h-full flex-col"
              >
                <Link
                  href={`/work/${project.slug}`}
                  className="block overflow-hidden rounded-lg border border-fg/10"
                >
                  <ProjectCover project={project} />
                </Link>

                <div className="mt-4 flex flex-1 flex-col justify-between px-1.5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-fg-muted">
                      <span className="text-accent">
                        {project.index} · {project.badge}
                      </span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-medium leading-[1.16] tracking-[-0.025em] text-fg sm:text-2xl">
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

                    <p className="mt-2 text-sm leading-relaxed text-fg-body">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-fg/10 pt-3.5">
                    <span className="truncate pr-3 text-[0.68rem] text-fg-muted">
                      {project.headlineMetric
                        ? `${project.headlineMetric.value} · ${project.headlineMetric.label}`
                        : project.client}
                    </span>
                    <Link
                      href={`/work/${project.slug}`}
                      className="editorial-link shrink-0 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-fg transition-colors hover:text-accent"
                    >
                      Open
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

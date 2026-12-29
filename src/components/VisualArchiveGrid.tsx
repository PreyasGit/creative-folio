"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  visuals,
  visualCategories,
  type VisualCategory,
  type VisualItem,
} from "@/content/visuals";

const matAccentByCategory: Record<VisualCategory, string> = {
  "Strategy & Social": "bg-[#23211C] text-[#F6F1E7]",
  "Creative Direction": "bg-[#434A36] text-[#F4EFE4]",
  "Design & UI": "bg-[#262B22] text-[#F4EFE4]",
  Video: "bg-[#2D2417] text-[#F2E2B3]",
  "Digital Art": "bg-[#8D3B2A] text-[#F9F2E8]",
};

function VisualPolaroid({ item }: { item: VisualItem }) {
  const inner = (
    <article className="polaroid group flex h-full flex-col justify-between">
      {/* Top Polaroid Frame Window */}
      <div>
        {item.image ? (
          <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-fg/10 bg-alt">
            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          <div
            className={`flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-lg p-5 transition-transform duration-500 ease-editorial group-hover:scale-[1.01] ${
              matAccentByCategory[item.category]
            }`}
          >
            <div className="flex items-center justify-between text-[0.62rem] font-medium uppercase tracking-[0.18em] opacity-75">
              <span>{item.sourceLabel}</span>
              <span>{item.year}</span>
            </div>

            <div className="my-2">
              <p className="font-display text-2xl leading-[1.08] tracking-[-0.015em] sm:text-[1.7rem]">
                {item.gujaratiTitle && (
                  <span className="mr-1.5 font-gujarati">{item.gujaratiTitle}</span>
                )}
                {item.title.split(" — ")[0]}
              </p>
              {item.highlight && (
                <p className="mt-2 inline-block rounded-full border border-current/25 px-2.5 py-0.5 text-[0.62rem] uppercase tracking-[0.12em] opacity-90">
                  {item.highlight}
                </p>
              )}
            </div>

            <p className="border-t border-current/15 pt-2.5 text-[0.7rem] opacity-80">
              {item.tool}
            </p>
          </div>
        )}
      </div>

      {/* Classic Deeper Polaroid Chin Caption */}
      <div className="mt-4 flex flex-1 flex-col justify-between px-1">
        <div>
          <div className="flex items-center justify-between gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-fg-muted">
            <span className="text-accent">
              {item.index} · {item.category}
            </span>
            <span>{item.year}</span>
          </div>

          <h2 className="type-card-title mt-2 text-fg transition-colors group-hover:text-accent">
            {item.gujaratiTitle && (
              <span className="mr-1.5 font-gujarati font-normal">
                {item.gujaratiTitle}
              </span>
            )}
            {item.title}
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-fg-body">
            {item.caption}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-fg/10 pt-3">
          <span className="truncate pr-3 text-[0.64rem] uppercase tracking-[0.12em] text-fg-muted">
            {item.role}
          </span>
          <span className="editorial-link shrink-0 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-fg group-hover:text-accent">
            {item.ctaLabel}
          </span>
        </div>
      </div>
    </article>
  );

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      {inner}
    </Link>
  );
}

export function VisualArchiveGrid() {
  const [active, setActive] = useState<"All" | VisualCategory>("All");

  const filtered =
    active === "All"
      ? visuals
      : visuals.filter((item) => item.category === active);

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter visual index"
        className="flex flex-wrap gap-2 border-b border-fg/15 pb-6"
      >
        {visualCategories.map((cat) => {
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
                  layoutId="visual-filter-pill"
                  transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-fg"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <VisualPolaroid item={item} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}

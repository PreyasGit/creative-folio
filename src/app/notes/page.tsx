import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notes } from "@/content/notes";
import { EditorialReveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Notes & Writing",
  description:
    "Short essays and observations on brand strategy, creative thinking, writing, and managing creative work by Preyas Mistry.",
};

export default function NotesPage() {
  return (
    <section className="bg-canvas pb-24 pt-12 sm:pt-16">
      <div className="mx-auto max-w-editorial px-6 sm:px-10">
        <div className="border-b border-fg/15 pb-10">
          <p className="type-eyebrow text-accent">
            Notes &amp; Writing
          </p>
          <h1 className="type-page-title mt-4 max-w-3xl text-fg">
            Thinking out loud on{" "}
            <span className="text-accent">strategy, taste</span> &amp;
            creative work
          </h1>
          <p className="type-body mt-5 max-w-xl text-fg-muted">
            Short, practical notes drawn from building brand feeds, writing copy,
            designing quiet web spaces, and keeping creative teams aligned.
          </p>
        </div>

        <div className="mt-6 divide-y divide-fg/15">
          {notes.map((note, idx) => (
            <EditorialReveal key={note.slug} delay={idx * 0.05}>
              <Link
                href={`/notes/${note.slug}`}
                className="group grid gap-5 rounded-xl py-10 transition-colors hover:bg-card sm:px-5 md:grid-cols-12 md:items-baseline"
              >
                <div className="md:col-span-3">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-accent">
                    {note.number} · {note.category}
                  </p>
                  <p className="mt-1 text-xs text-fg-muted">
                    {note.date} · {note.readTime}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <h2 className="font-display text-3xl font-normal leading-[1.15] tracking-[-0.015em] text-fg transition-colors group-hover:text-accent sm:text-4xl">
                    {note.title}
                  </h2>
                  <p className="mt-2 font-sans text-base font-medium text-fg-body">
                    {note.subtitle}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fg-muted">
                    {note.excerpt}
                  </p>
                </div>

                <div className="flex md:col-span-1 md:justify-end">
                  <ArrowUpRight className="h-5 w-5 text-fg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </div>
              </Link>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

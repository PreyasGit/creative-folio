import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notes, getNoteBySlug } from "@/content/notes";
import { ReadingProgress } from "@/components/MotionPrimitives";

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) return { title: "Note not found" };
  return {
    title: note.title,
    description: note.excerpt,
  };
}

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) notFound();

  const currentIndex = notes.findIndex((n) => n.slug === slug);
  const nextNote = notes[(currentIndex + 1) % notes.length];

  return (
    <article className="bg-canvas pb-24 pt-12 sm:pt-16">
      <ReadingProgress color="terracotta" />

      <div className="mx-auto max-w-reading px-6 sm:px-8">
        <Link
          href="/notes"
          className="editorial-link text-xs uppercase tracking-[0.16em] text-fg-muted hover:text-fg"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All notes
        </Link>

        <header className="mt-10 border-b border-fg/15 pb-9">
          <p className="type-eyebrow text-accent">
            Note {note.number} · {note.category}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.2rem,4.6vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.02em] text-fg">
            {note.title}
          </h1>
          <p className="mt-4 font-sans text-lg font-medium leading-relaxed text-fg-body">
            {note.subtitle}
          </p>
          <p className="mt-5 text-xs uppercase tracking-[0.16em] text-fg-muted">
            By Preyas Mistry · {note.date} · {note.readTime}
          </p>
        </header>

        <div className="essay-prose mt-10">
          {note.body.map((block, i) => {
            if (block.type === "heading") {
              return <h2 key={i}>{block.content as string}</h2>;
            }
            if (block.type === "quote") {
              return <blockquote key={i}>{block.content as string}</blockquote>;
            }
            if (block.type === "list") {
              return (
                <ul key={i}>
                  {(block.content as string[]).map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              );
            }
            return <p key={i}>{block.content as string}</p>;
          })}
        </div>

        <footer className="mt-16 border-t border-fg/15 pt-10">
          <p className="text-[0.7rem] uppercase tracking-[0.2em] text-fg-muted">
            Continue reading
          </p>
          <Link
            href={`/notes/${nextNote.slug}`}
            className="group mt-3 flex items-baseline justify-between gap-4"
          >
            <span className="font-display text-2xl leading-snug text-fg transition-colors group-hover:text-accent sm:text-3xl">
              {nextNote.title}
            </span>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-fg group-hover:text-accent" />
          </Link>
        </footer>
      </div>
    </article>
  );
}

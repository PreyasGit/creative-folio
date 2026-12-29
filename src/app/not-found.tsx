import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-canvas py-32 text-center">
      <div className="mx-auto max-w-lg px-6">
        <p className="type-eyebrow text-accent">404</p>
        <h1 className="type-page-title mt-4 text-fg">Page not found.</h1>
        <p className="type-body mt-4 text-fg-muted">
          The page you&apos;re looking for may have moved or been archived.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center rounded-full bg-fg px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-canvas transition-opacity hover:opacity-85"
        >
          Return home
        </Link>
      </div>
    </section>
  );
}

import Link from "next/link";
import { siteConfig } from "@/content/site";

export function SiteFooter() {
  return (
    <footer data-nav-theme="dark" className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-editorial px-6 pb-12 pt-20 sm:px-10 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">
              Open for collaborations
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] sm:text-5xl">
              Have a sharp brief — <br />
              <span className="italic text-ivory/80">or a half-formed idea?</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-stone">
              Available for freelance brand &amp; social strategy, creative direction,
              writing, design, video editing, and remote creative roles.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center border-b border-gold pb-1 font-serif text-xl text-ivory transition-colors hover:text-gold"
              >
                {siteConfig.email}
              </a>
              <Link
                href="/inquire"
                className="rounded-full border border-ivory/20 px-5 py-2 text-xs uppercase tracking-[0.16em] text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal"
              >
                Send an inquiry
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 lg:col-span-6 lg:justify-self-end">
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.2em] text-stone/70">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-stone">
                <li>
                  <Link href="/#work" className="transition-colors hover:text-ivory">
                    Selected Work
                  </Link>
                </li>
                <li>
                  <Link href="/visuals" className="transition-colors hover:text-ivory">
                    Visual Archive
                  </Link>
                </li>
                <li>
                  <Link href="/notes" className="transition-colors hover:text-ivory">
                    Notes &amp; Writing
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="transition-colors hover:text-ivory">
                    About &amp; Capabilities
                  </Link>
                </li>
                <li>
                  <Link href="/inquire" className="transition-colors hover:text-ivory">
                    Inquire
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.2em] text-stone/70">
                Other Rooms
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-stone">
                {siteConfig.ecosystem.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-ivory"
                    >
                      {item.gujaratiPrefix ? (
                        <>
                          <span className="font-gujarati">{item.gujaratiPrefix}</span>{" "}
                          {item.title}
                        </>
                      ) : (
                        item.title
                      )}
                    </a>
                  </li>
                ))}
              </ul>

              <p className="mt-7 text-[0.7rem] uppercase tracking-[0.2em] text-stone/70">
                Social
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-stone">
                {siteConfig.socials.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-ivory"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="hairline-dark-t mt-16 flex flex-col items-start justify-between gap-3 pt-6 text-xs text-stone/70 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.location}
          </p>
          <p>Strategy · Management · Social · Design · Video · Digital Art</p>
        </div>
      </div>
    </footer>
  );
}

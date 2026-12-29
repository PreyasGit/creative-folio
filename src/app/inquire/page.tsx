import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { InquiryForm } from "@/components/InquiryForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export const metadata: Metadata = {
  title: "Inquire",
  description:
    "Get in touch with Preyas Mistry for creative strategy, management, social & content, design, video, digital illustration, or remote creative roles.",
};

const steps = [
  {
    n: "01",
    title: "Read & diagnose",
    body: "I review your note, links, and goals personally — usually replying within 24–48 hours.",
  },
  {
    n: "02",
    title: "Quick alignment call",
    body: "A short 20-minute chat to clarify scope, audience, timing, and whether we're a strong fit.",
  },
  {
    n: "03",
    title: "Clear next step",
    body: "A concise one-page direction note, timeline, and deliverables before any work kicks off.",
  },
];

export default function InquirePage() {
  return (
    <div data-nav-theme="dark" className="bg-charcoal text-ivory">
      <section className="pb-20 pt-12 sm:pt-16">
        <div className="mx-auto max-w-editorial px-6 sm:px-10">
          {/* Header */}
          <div className="border-b border-ivory/15 pb-10">
            <div className="flex flex-wrap items-center justify-between gap-4 text-stone">
              <span className="type-meta inline-flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                {siteConfig.availability}
              </span>
              <span className="type-meta">Surat, India · IST (UTC+5:30)</span>
            </div>

            <h1 className="type-page-title mt-6 max-w-4xl text-ivory">
              Start a <span className="italic text-gold">conversation.</span>
            </h1>
            <p className="type-body mt-5 max-w-xl text-stone">
              Open to freelance projects, remote collaborations, and creative roles
              across strategy, management, social, design, video, and digital art.
            </p>
          </div>

          {/* Main 2-column layout */}
          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* Left: Direct channels */}
            <div className="space-y-10 lg:col-span-5">
              <div>
                <p className="type-eyebrow text-gold">
                  Direct email
                </p>
                <CopyEmailButton dark />
              </div>

              <div className="grid grid-cols-2 gap-6 border-t border-ivory/12 pt-8">
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.2em] text-stone/70">
                    Phone / WhatsApp
                  </p>
                  <p className="mt-2 text-sm font-medium text-ivory">{siteConfig.phone}</p>
                </div>
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.2em] text-stone/70">
                    Response time
                  </p>
                  <p className="mt-2 text-sm font-medium text-ivory">Within 24–48 hrs</p>
                </div>
              </div>

              <div className="border-t border-ivory/12 pt-8">
                <p className="text-[0.68rem] uppercase tracking-[0.2em] text-stone/70">
                  Elsewhere
                </p>
                <ul className="mt-4 grid grid-cols-2 gap-y-3 text-sm">
                  {siteConfig.socials.map((s) => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-ivory hover:text-gold"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-ivory/12 pt-8">
                <p className="text-[0.68rem] uppercase tracking-[0.2em] text-stone/70">
                  Looking for a different side?
                </p>
                <div className="mt-4 space-y-2.5 text-sm">
                  <a
                    href="https://kalatmak-mosaic.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-ivory/15 bg-charcoal-soft px-4 py-3 text-ivory transition-colors hover:border-gold"
                  >
                    <span>
                      <span className="font-gujarati">કલાત્મક</span> Mosaic — Art Gallery
                    </span>
                  </a>
                  <a
                    href="https://preyas-portfolio.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-ivory/15 bg-charcoal-soft px-4 py-3 text-ivory transition-colors hover:border-ivory"
                  >
                    <span>Software &amp; AI Portfolio</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Crisp dark editorial inquiry sheet */}
            <div className="lg:col-span-7">
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* Process strip */}
      <section className="border-t border-ivory/12 bg-[#131311] py-16 sm:py-20">
        <div className="mx-auto max-w-editorial px-6 sm:px-10">
          <p className="type-eyebrow text-gold">
            What Happens Next
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.n} className="border-t border-ivory/20 pt-5">
                <span className="text-xs font-medium tracking-[0.16em] text-gold">
                  {step.n}
                </span>
                <h2 className="type-card-title mt-2 text-ivory">
                  {step.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

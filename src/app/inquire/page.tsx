import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { InquiryForm } from "@/components/InquiryForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export const metadata: Metadata = {
  title: "Inquire",
  description:
    "Contact Preyas Mistry for creative strategy, management, social, design, video, digital art, or remote roles.",
};

export default function InquirePage() {
  return (
    <div className="bg-canvas pb-24 pt-12 text-fg sm:pt-16">
      <div className="mx-auto max-w-editorial px-6 sm:px-10">
        <div className="border-b border-fg/15 pb-8">
          <p className="type-eyebrow text-accent">Inquire</p>
          <h1 className="type-page-title mt-3 text-fg">
            Start a <span className="text-accent">conversation.</span>
          </h1>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="text-[0.68rem] uppercase tracking-[0.2em] text-fg-muted">
                Email
              </p>
              <CopyEmailButton />
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-fg/12 pt-6">
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.2em] text-fg-muted">
                  Phone
                </p>
                <p className="mt-1.5 text-sm text-fg">{siteConfig.phone}</p>
              </div>
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.2em] text-fg-muted">
                  Reply
                </p>
                <p className="mt-1.5 text-sm text-fg">24–48 hrs</p>
              </div>
            </div>

            <div className="border-t border-fg/12 pt-6">
              <p className="text-[0.68rem] uppercase tracking-[0.2em] text-fg-muted">
                Social
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {siteConfig.socials.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-fg hover:text-accent"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm />
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy } from "lucide-react";
import { siteConfig } from "@/content/site";

const scopes = [
  "Creative Strategy",
  "Creative Management",
  "Social & Content",
  "Graphic & UI Design",
  "Video",
  "Digital Illustration & Art",
  "Full-Time / Remote Role",
];

const timelines = ["ASAP", "Within a month", "2–3 months", "Just exploring"];

export function InquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [selectedScopes, setSelectedScopes] = useState<string[]>(["Creative Strategy"]);
  const [timeline, setTimeline] = useState<string>(timelines[1]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  function toggleScope(item: string) {
    setSelectedScopes((prev) =>
      prev.includes(item)
        ? prev.length > 1
          ? prev.filter((x) => x !== item)
          : prev
        : [...prev, item]
    );
  }

  function buildSummary() {
    return `Hi Preyas,

Name: ${name || "—"}
Reply email: ${email || "—"}
Brand / Company: ${organization || "—"}
Looking for: ${selectedScopes.join(", ")}
Timeline: ${timeline}

${message || ""}`;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Inquiry] ${selectedScopes[0]} — ${name || "New project"}`
    );
    const body = encodeURIComponent(buildSummary());
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(buildSummary());
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      setCopiedSummary(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-ivory/15 bg-charcoal-soft p-7 sm:p-10"
    >
      <div className="border-b border-ivory/12 pb-5">
        <p className="type-eyebrow text-gold">
          Project or Role Brief
        </p>
        <h2 className="type-card-title mt-1.5 text-ivory">
          Tell me what you&apos;re working on
        </h2>
      </div>

      <div className="mt-7 space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="inq-name"
              className="block text-[0.68rem] font-medium uppercase tracking-[0.16em] text-stone"
            >
              Your name *
            </label>
            <input
              id="inq-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ananya Shah"
              className="mt-2 w-full border-b border-ivory/25 bg-transparent py-2.5 text-sm text-ivory placeholder:text-stone/40 focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="inq-email"
              className="block text-[0.68rem] font-medium uppercase tracking-[0.16em] text-stone"
            >
              Email address *
            </label>
            <input
              id="inq-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@studio.com"
              className="mt-2 w-full border-b border-ivory/25 bg-transparent py-2.5 text-sm text-ivory placeholder:text-stone/40 focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="inq-org"
              className="block text-[0.68rem] font-medium uppercase tracking-[0.16em] text-stone"
            >
              Brand or company
            </label>
            <input
              id="inq-org"
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Optional"
              className="mt-2 w-full border-b border-ivory/25 bg-transparent py-2.5 text-sm text-ivory placeholder:text-stone/40 focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="inq-timeline"
              className="block text-[0.68rem] font-medium uppercase tracking-[0.16em] text-stone"
            >
              Timeline
            </label>
            <select
              id="inq-timeline"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="mt-2 w-full border-b border-ivory/25 bg-transparent py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
            >
              {timelines.map((t) => (
                <option key={t} value={t} className="bg-charcoal text-ivory">
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <fieldset>
          <legend className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-stone">
            Areas involved (select one or more)
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {scopes.map((item) => {
              const active = selectedScopes.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleScope(item)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
                    active
                      ? "border-ivory bg-ivory text-charcoal font-medium"
                      : "border-ivory/20 bg-transparent text-stone hover:border-ivory/55 hover:text-ivory"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor="inq-message"
            className="block text-[0.68rem] font-medium uppercase tracking-[0.16em] text-stone"
          >
            Short note *
          </label>
          <textarea
            id="inq-message"
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share a quick outline of the project, role, or problem you want help untangling."
            className="mt-2 w-full resize-y border-b border-ivory/25 bg-transparent py-2.5 text-sm leading-relaxed text-ivory placeholder:text-stone/40 focus:border-gold focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex items-center rounded-full bg-ivory px-7 py-3 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-gold"
          >
            Send via email
          </button>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-ivory transition-colors hover:border-ivory"
          >
            {copiedSummary ? (
              <>
                <Check className="h-3.5 w-3.5 text-gold" />
                Brief copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy brief
              </>
            )}
          </button>
        </div>

        {sent && (
          <p className="text-xs text-gold">
            Email draft opened in your mail client. If nothing opened, hit &ldquo;Copy brief&rdquo;
            and paste it directly to {siteConfig.email}.
          </p>
        )}
      </div>
    </form>
  );
}

import type { CaseChapter } from "@/content/projects";

export function ChapterPlate({
  kind,
  caption,
  dark = false,
}: {
  kind: NonNullable<CaseChapter["plateKind"]>;
  caption?: string;
  dark?: boolean;
}) {
  return (
    <figure className="mt-10">
      {kind === "glimpse-phone" && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-ivory/10 bg-[#121210] px-6 py-10 sm:py-12">
          <div className="w-full max-w-[270px] rounded-[2rem] border border-ivory/20 bg-[#1B1A18] p-4 shadow-2xl">
            <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-ivory/15" />
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C9A42F]/70 bg-[#121210] font-serif text-sm italic text-[#D8B44B]">
                tg
              </div>
              <div>
                <p className="text-xs font-semibold text-ivory">theglimpse_</p>
                <p className="text-[0.65rem] text-stone">Users Choice Award · 2023</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 border-y border-ivory/10 py-3 text-center">
              <div>
                <p className="text-xs font-semibold text-ivory">138</p>
                <p className="text-[0.6rem] text-stone">posts</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-ivory">1.1K</p>
                <p className="text-[0.6rem] text-stone">followers</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#D8B44B]">10.3K</p>
                <p className="text-[0.6rem] text-stone">30d views</p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {[
                "bg-[#4A3828]",
                "bg-[#D4C7B2]",
                "bg-[#2F2B26]",
                "bg-[#C9A42F]/45",
                "bg-[#1F1E1C]",
                "bg-[#7A6345]",
              ].map((cls, i) => (
                <div key={i} className={`aspect-[4/5] rounded-[2px] ${cls}`} />
              ))}
            </div>
          </div>
        </div>
      )}

      {kind === "glimpse-grid" && (
        <div className="rounded-xl border border-ink/10 bg-paper p-5 sm:p-8">
          <div className="mb-4 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.18em] text-muted">
            <span>Curated 3×3 Grid Cadence</span>
            <span>Weddings + Corporate</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {[
              { label: "Candlelight", bg: "bg-[#2C1E14] text-[#E6C775]" },
              { label: "Heritage Arch", bg: "bg-[#E2D6C2] text-[#2F2B24]" },
              { label: "Garden Portrait", bg: "bg-[#4A533D] text-[#F2ECE0]" },
              { label: "Grand Stair", bg: "bg-[#D5C3AA] text-[#28241E]" },
              { label: "Monochrome", bg: "bg-[#232321] text-[#E7E4DC]" },
              { label: "After-Party", bg: "bg-[#6E3427] text-[#F4E7DC]" },
              { label: "Editorial Frame", bg: "bg-[#C7A652]/35 text-[#2B261E]" },
              { label: "Corporate Sharp", bg: "bg-[#3A3E3F] text-[#E8E6E1]" },
              { label: "Silhouette", bg: "bg-[#151412] text-[#D8B44B]" },
            ].map((tile) => (
              <div
                key={tile.label}
                className={`flex aspect-square items-end p-2.5 sm:p-3 ${tile.bg}`}
              >
                <span className="text-[0.62rem] uppercase tracking-[0.14em] opacity-85">
                  {tile.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {kind === "glimpse-insights" && (
        <div className="rounded-xl border border-ivory/10 bg-[#121210] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[0.7rem] uppercase tracking-[0.18em] text-stone">
            <span>Discovery Split · Feb 21 – Mar 22</span>
            <span className="text-[#D8B44B]">Mon · Tue · Sat · 6–9 PM</span>
          </div>
          <div className="mt-6 space-y-5">
            <div>
              <div className="flex justify-between text-xs text-ivory">
                <span>Non-follower discovery</span>
                <span className="font-semibold text-[#D8B44B]">82%</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-ivory/10">
                <div className="h-full w-[82%] rounded-full bg-[#C9A42F]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-ivory">
                <span>Existing followers</span>
                <span className="font-semibold text-stone">18%</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-ivory/10">
                <div className="h-full w-[18%] rounded-full bg-ivory/40" />
              </div>
            </div>
          </div>
        </div>
      )}

      {kind === "mosaic-wall" && (
        <div className="rounded-xl border border-ink/10 bg-[#F5F0E8] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { name: "Green on Red", series: "Collection 01", swatch: "bg-[#B83227]" },
              { name: "Amber Gaze", series: "Collection 01", swatch: "bg-[#C2974E]" },
              { name: "Shadow Companion", series: "Collection 02", swatch: "bg-[#31332D]" },
            ].map((art) => (
              <div key={art.name} className="border border-[#393A32]/15 bg-[#FCFBF7] p-3 shadow-sm">
                <div className={`aspect-[4/3] w-full ${art.swatch}`} />
                <p className="mt-3 font-serif text-base text-[#393A32]">{art.name}</p>
                <p className="text-[0.65rem] uppercase tracking-[0.16em] text-[#687055]">
                  {art.series}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {kind === "mosaic-projector" && (
        <div className="grid overflow-hidden rounded-xl border border-ivory/15 sm:grid-cols-2">
          <div className="bg-[#F5F0E8] p-8 text-[#393A32]">
            <p className="text-[0.66rem] uppercase tracking-[0.18em] text-[#687055]">
              Daylight Wall · /
            </p>
            <p className="mt-6 font-gujarati text-2xl">કલાત્મક</p>
            <p className="font-serif text-3xl leading-none">
              Mosaic<span className="text-[#9A563A]">.</span>
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#645E54]">
              Warm plaster `#F5F0E8` · Slow horizontal walk · Quiet wall labels.
            </p>
          </div>
          <div className="relative overflow-hidden bg-[#111310] p-8 text-[#F5EFE2]">
            <div className="pointer-events-none absolute -left-8 top-4 h-44 w-44 rounded-full bg-[#F3D6A9]/15 blur-3xl" />
            <p className="relative text-[0.66rem] uppercase tracking-[0.18em] text-[#B0AB91]">
              Projector Room · /inquire
            </p>
            <p className="relative mt-6 font-serif text-2xl leading-snug text-[#FFF8E9]">
              A work stayed with you?
              <br />
              <span className="italic text-[#FFF8E9]/75">Tell me about it.</span>
            </p>
            <p className="relative mt-4 text-xs text-[#B0AB91]">
              Nocturnal plaster `#111310` · Masked light &amp; canvas dust motes.
            </p>
          </div>
        </div>
      )}

      {kind === "katha-identity" && (
        <div className="grid gap-4 rounded-xl border border-ink/10 bg-paper p-6 sm:grid-cols-12 sm:p-8">
          <div className="flex flex-col justify-between bg-[#28211C] p-6 text-[#F4ECE0] sm:col-span-7">
            <span className="text-[0.65rem] uppercase tracking-[0.2em] text-[#D27B62]">
              Primary Wordmark
            </span>
            <p className="my-8 font-serif text-5xl tracking-[-0.02em]">
              Katha<span className="italic text-[#D27B62]">.</span>
            </p>
            <p className="text-xs text-[#F4ECE0]/70">
              Roast for the second cup — the one nobody rushes.
            </p>
          </div>
          <div className="flex flex-col justify-between border border-ink/15 bg-[#F4ECE0] p-6 text-[#28211C] sm:col-span-5">
            <span className="text-[0.65rem] uppercase tracking-[0.18em] text-[#9E4B35]">
              Bag Insert Card
            </span>
            <p className="my-6 font-serif text-lg italic leading-snug">
              &ldquo;Write down one line from the best conversation you had over this bag.&rdquo;
            </p>
            <span className="text-[0.65rem] uppercase tracking-[0.16em] text-muted">
              Table Notes · No. 01
            </span>
          </div>
        </div>
      )}

      {kind === "katha-campaign" && (
        <div className="grid gap-3 rounded-xl border border-ivory/10 bg-[#121210] p-6 sm:grid-cols-3">
          {[
            { pct: "40%", title: "Overheard at 9 AM", channel: "Reels · DaVinci Resolve" },
            { pct: "35%", title: "Inside the Bag", channel: "Editorial Carousels" },
            { pct: "25%", title: "Table Notes", channel: "Packaging Postcards" },
          ].map((col) => (
            <div key={col.title} className="border border-ivory/10 bg-charcoal-soft p-5">
              <p className="font-serif text-3xl text-[#D27B62]">{col.pct}</p>
              <p className="mt-3 font-serif text-lg text-ivory">{col.title}</p>
              <p className="mt-1 text-xs text-stone">{col.channel}</p>
            </div>
          ))}
        </div>
      )}

      {kind === "engine-board" && (
        <div className="rounded-xl border border-ink/10 bg-paper p-5 sm:p-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
            {[
              { s: "01", t: "Capture", d: "Voice note → 20-word problem" },
              { s: "02", t: "Brief", d: "Goals, angle, non-goals" },
              { s: "03", t: "Sprint", d: "3 hooks + script draft" },
              { s: "04", t: "Craft", d: "Design, edit, grade" },
              { s: "05", t: "Learn", d: "14-day insight note" },
            ].map((item, idx) => (
              <div
                key={item.s}
                className={`border p-4 ${
                  idx === 1
                    ? "border-charcoal bg-charcoal text-ivory"
                    : "border-ink/15 bg-ivory text-ink"
                }`}
              >
                <span className={`text-[0.65rem] uppercase tracking-[0.18em] ${idx === 1 ? "text-gold" : "text-olive"}`}>
                  Gate {item.s}
                </span>
                <p className="mt-2 font-serif text-lg">{item.t}</p>
                <p className={`mt-1 text-xs leading-relaxed ${idx === 1 ? "text-stone" : "text-muted"}`}>
                  {item.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {kind === "placement-flows" && (
        <div className="grid gap-4 rounded-xl border border-ink/10 bg-paper p-6 sm:grid-cols-3 sm:p-8">
          {[
            { step: "Screen 01", title: "Eligibility Check", line: "Branch, CGPA & active backlogs parsed instantly into green/amber flags." },
            { step: "Screen 02", title: "Drive Timeline", line: "Chronological view of registration close, aptitude test & interview day." },
            { step: "Screen 03", title: "Status Tracker", line: "One calm card per application — zero group-chat digging required." },
          ].map((screen) => (
            <div key={screen.step} className="rounded-xl border border-ink/15 bg-ivory p-5">
              <div className="mb-4 h-1 w-10 rounded-full bg-olive/60" />
              <p className="text-[0.64rem] uppercase tracking-[0.16em] text-olive">
                {screen.step}
              </p>
              <p className="mt-1 font-serif text-lg text-ink">{screen.title}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">{screen.line}</p>
            </div>
          ))}
        </div>
      )}

      {caption && (
        <figcaption
          className={`mt-3 text-xs leading-relaxed ${
            dark ? "text-stone/80" : "text-muted"
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

import type { Project } from "@/content/projects";

export function ProjectCover({ project }: { project: Project }) {
  if (project.coverImage) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream">
        <img
          src={project.coverImage}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  switch (project.coverKind) {
    case "glimpse":
      return (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#161614] p-6 text-ivory sm:p-8">
          <div className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full bg-[#C9A42F]/15 blur-3xl transition-transform duration-700 ease-editorial group-hover:scale-125" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-start justify-between text-[0.68rem] uppercase tracking-[0.2em] text-ivory/55">
              <span>01 · the prelude</span>
              <span>@theglimpse_</span>
            </div>

            <div className="grid grid-cols-12 items-end gap-4">
              <div className="col-span-7">
                <p className="font-serif text-[clamp(2rem,3.6vw,3.4rem)] italic leading-[0.95] text-[#D8B44B] transition-transform duration-700 ease-editorial group-hover:translate-x-1">
                  the glimpse
                </p>
                <p className="mt-3 max-w-[22ch] text-xs leading-relaxed text-ivory/65">
                  Wedding cinematography &amp; B2B brand presence — strategy, grid &amp; Reels.
                </p>
              </div>
              <div className="col-span-5 flex flex-col items-end justify-end">
                <div className="grid w-full max-w-[170px] grid-cols-3 gap-1.5 rounded-sm border border-ivory/15 bg-ivory/[0.04] p-2">
                  {[
                    "bg-[#3B2E22]",
                    "bg-[#C9A42F]/55",
                    "bg-[#252421]",
                    "bg-[#6A563C]",
                    "bg-[#E8DFCE]/80",
                    "bg-[#4E3E31]",
                    "bg-[#2A2825]",
                    "bg-[#9A7F3A]/60",
                    "bg-[#1F1E1C]",
                  ].map((tone, i) => (
                    <div key={i} className={`aspect-square rounded-[2px] ${tone}`} />
                  ))}
                </div>
                <p className="mt-2 font-serif text-lg text-ivory">
                  82% <span className="font-sans text-[0.65rem] uppercase tracking-[0.14em] text-ivory/55">non-follower reach</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    case "mosaic":
      return (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F0E8] p-6 text-[#393A32] sm:p-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_28%_22%,rgba(255,255,255,0.75),transparent_58%)]" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-start justify-between text-[0.68rem] uppercase tracking-[0.18em] text-[#687055]">
              <span>Exhibition Room · Live</span>
              <span>kalatmak-mosaic</span>
            </div>

            <div className="grid grid-cols-12 items-center gap-4">
              <div className="col-span-6">
                <p className="font-gujarati text-[clamp(1.7rem,2.6vw,2.5rem)] leading-tight text-[#393A32]">
                  કલાત્મક
                </p>
                <p className="-mt-1 font-serif text-[clamp(1.9rem,3vw,2.9rem)] leading-none tracking-[-0.02em] text-[#393A32]">
                  Mosaic<span className="text-[#9A563A]">.</span>
                </p>
                <p className="mt-2.5 text-[0.72rem] text-[#645E54]">
                  Slow-walk art gallery &amp; nocturnal projector inquiry room.
                </p>
              </div>
              <div className="col-span-6 flex items-center justify-end gap-2.5">
                <div className="w-[46%] border border-[#393A32]/15 bg-[#FCFBF7] p-2 shadow-sm transition-transform duration-700 ease-editorial group-hover:-translate-y-1">
                  <div className="aspect-square bg-[#B83227]" />
                  <p className="mt-1.5 text-[0.58rem] uppercase tracking-[0.12em] text-[#645E54]">
                    Green on Red
                  </p>
                </div>
                <div className="w-[46%] translate-y-3 border border-[#393A32]/15 bg-[#FCFBF7] p-2 shadow-sm transition-transform duration-700 ease-editorial group-hover:translate-y-1">
                  <div className="aspect-square bg-[#C9A25B]" />
                  <p className="mt-1.5 text-[0.58rem] uppercase tracking-[0.12em] text-[#645E54]">
                    Amber Gaze
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "katha":
      return (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#28211C] p-6 text-[#F4ECE0] sm:p-8">
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-[#9E4B35]/35 blur-3xl transition-transform duration-700 ease-editorial group-hover:scale-125" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-start justify-between text-[0.68rem] uppercase tracking-[0.2em] text-[#F4ECE0]/55">
              <span>Concept Study · Brand &amp; Copy</span>
              <span>Issue 04</span>
            </div>

            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-serif text-[clamp(2.2rem,4vw,3.8rem)] leading-[0.92] tracking-[-0.02em] text-[#F4ECE0]">
                  Katha<span className="italic text-[#D27B62]">.</span>
                </p>
                <p className="mt-3 max-w-[26ch] font-serif text-base italic text-[#F4ECE0]/80">
                  &ldquo;Roast for the second cup — the one nobody rushes.&rdquo;
                </p>
              </div>
              <div className="hidden shrink-0 border border-[#F4ECE0]/20 bg-[#F4ECE0] px-4 py-5 text-[#28211C] shadow-md transition-transform duration-700 ease-editorial group-hover:-rotate-2 sm:block">
                <p className="text-[0.58rem] uppercase tracking-[0.18em] text-[#9E4B35]">
                  Morning Filter
                </p>
                <p className="mt-2 font-serif text-lg leading-tight">Chikmagalur</p>
                <div className="mt-3 flex gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28211C]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#9E4B35]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#5A6347]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "engine":
      return (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDE6D8] p-6 text-ink sm:p-8">
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-start justify-between text-[0.68rem] uppercase tracking-[0.2em] text-muted">
              <span>System Study · Creative Ops</span>
              <span>5 Gates</span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {[
                { n: "01", t: "Diagnose" },
                { n: "02", t: "Brief" },
                { n: "03", t: "Copy" },
                { n: "04", t: "Craft" },
                { n: "05", t: "Learn" },
              ].map((s, i) => (
                <div
                  key={s.n}
                  className={`flex aspect-[4/5] flex-col justify-between border p-2.5 transition-transform duration-500 ease-editorial sm:p-3 ${
                    i === 1
                      ? "border-charcoal bg-charcoal text-ivory group-hover:-translate-y-1.5"
                      : "border-ink/15 bg-paper text-ink group-hover:-translate-y-0.5"
                  }`}
                >
                  <span
                    className={`text-[0.6rem] uppercase tracking-[0.14em] ${
                      i === 1 ? "text-gold" : "text-olive"
                    }`}
                  >
                    {s.n}
                  </span>
                  <span className="font-serif text-xs sm:text-sm">{s.t}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-ink/15 pt-3 text-xs text-muted">
              <span>Brief clarity · QA rubric · AI research loop</span>
              <span className="font-medium text-ink">Notion + Figma</span>
            </div>
          </div>
        </div>
      );

    case "placement":
    default:
      return (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#262B22] p-6 text-ivory sm:p-8">
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-start justify-between text-[0.68rem] uppercase tracking-[0.2em] text-ivory/55">
              <span>SSIP Hackathon Finalist</span>
              <span>Figma · Mobile UX</span>
            </div>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-serif text-[clamp(1.8rem,3vw,2.7rem)] leading-tight">
                  Placement App
                </p>
                <p className="mt-2 max-w-[26ch] text-xs text-ivory/65">
                  Calm mobile drive timelines &amp; eligibility cards replacing campus spreadsheet chaos.
                </p>
              </div>
              <div className="hidden w-28 rounded-t-xl border border-b-0 border-ivory/20 bg-ivory/10 p-3 pb-0 sm:block">
                <div className="h-2 w-12 rounded-full bg-ivory/40" />
                <div className="mt-3 space-y-2">
                  <div className="h-8 rounded bg-ivory/85" />
                  <div className="h-5 rounded bg-ivory/20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );
  }
}

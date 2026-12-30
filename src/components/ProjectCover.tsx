import type { Project } from "@/content/projects";

const gradientByProject: Record<
  Project["coverKind"],
  {
    bg: string;
    text: string;
    meta: string;
    eyebrow: string;
    dot: string;
  }
> = {
  // 01 · The Glimpse — Obsidian & warm antique brass (wedding & film studio)
  glimpse: {
    bg: "bg-gradient-to-br from-[#161412] via-[#2B2318] to-[#7B6027]",
    text: "text-[#F7F2E8]",
    meta: "text-[#F7F2E8]/70",
    eyebrow: "text-[#E5C266]",
    dot: "text-[#E5C266]",
  },
  // 02 · કલાત્મક Mosaic — Gallery plaster & warm terracotta wash
  mosaic: {
    bg: "bg-gradient-to-br from-[#F3EDE2] via-[#E4D3BE] to-[#C68466]",
    text: "text-[#26221E]",
    meta: "text-[#26221E]/70",
    eyebrow: "text-[#8B3D28]",
    dot: "text-[#9E3F26]",
  },
  // 03 · Katha Roast Co. — Roasted espresso & terracotta clay
  katha: {
    bg: "bg-gradient-to-br from-[#231915] via-[#4D2C21] to-[#A34832]",
    text: "text-[#F7F0E8]",
    meta: "text-[#F7F0E8]/72",
    eyebrow: "text-[#F09A82]",
    dot: "text-[#F09A82]",
  },
  // 04 · The Creative Engine — Deep slate-sage & calm olive
  engine: {
    bg: "bg-gradient-to-br from-[#1B231F] via-[#2F4037] to-[#5B7264]",
    text: "text-[#F2F5F2]",
    meta: "text-[#F2F5F2]/70",
    eyebrow: "text-[#B8D1BE]",
    dot: "text-[#B8D1BE]",
  },
  // 05 · Placement Android App — Deep ink-navy & steel slate
  placement: {
    bg: "bg-gradient-to-br from-[#161C28] via-[#24324A] to-[#41587C]",
    text: "text-[#F2F5FA]",
    meta: "text-[#F2F5FA]/70",
    eyebrow: "text-[#B4C8E8]",
    dot: "text-[#B4C8E8]",
  },
};

export function ProjectCover({ project }: { project: Project }) {
  if (project.coverImage) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-alt">
        <img
          src={project.coverImage}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const theme = gradientByProject[project.coverKind] ?? gradientByProject.glimpse;
  const endsWithPeriod = project.title.trim().endsWith(".");

  return (
    <div
      className={`relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden p-6 transition-transform duration-500 ease-editorial sm:p-7 ${theme.bg} ${theme.text}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10 blur-3xl transition-transform duration-700 ease-editorial group-hover:scale-125"
      />

      <div className="relative flex items-center justify-between gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em]">
        <span className={theme.eyebrow}>
          {project.index} · {project.badge}
        </span>
        <span className={theme.meta}>{project.year}</span>
      </div>

      <div className="relative">
        <p className="font-display text-[clamp(1.75rem,2.8vw,2.45rem)] font-medium leading-[1.04] tracking-[-0.03em] transition-transform duration-500 ease-editorial group-hover:translate-x-1">
          {project.gujaratiTitle && (
            <span className="mr-2 font-gujarati font-normal">
              {project.gujaratiTitle}
            </span>
          )}
          {project.title}
          {!endsWithPeriod && <span className={theme.dot}>.</span>}
        </p>
        <p className={`mt-2.5 max-w-[36ch] text-xs leading-relaxed ${theme.meta}`}>
          {project.tools.slice(0, 4).join(" · ")}
        </p>
      </div>
    </div>
  );
}

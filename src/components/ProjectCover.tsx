import type { Project } from "@/content/projects";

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

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-alt p-6 text-fg transition-colors duration-300 group-hover:bg-alt/80 sm:p-7">
      <div className="flex items-center justify-between gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.18em]">
        <span className="text-accent">
          {project.index} · {project.badge}
        </span>
        <span className="text-fg-muted">{project.year}</span>
      </div>

      <div>
        <p className="font-display text-[clamp(1.75rem,2.8vw,2.45rem)] font-medium leading-[1.04] tracking-[-0.03em] text-fg transition-transform duration-500 ease-editorial group-hover:translate-x-1">
          {project.gujaratiTitle && (
            <span className="mr-2 font-gujarati font-normal">
              {project.gujaratiTitle}
            </span>
          )}
          {project.title}
          <span className="text-accent">.</span>
        </p>
        <p className="mt-2.5 max-w-[36ch] text-xs leading-relaxed text-fg-muted">
          {project.tools.slice(0, 4).join(" · ")}
        </p>
      </div>
    </div>
  );
}

import { siteConfig } from "@/content/site";

export function EcosystemSection() {
  return (
    <div className="pt-12 sm:pt-16">
      <div className="flex items-end justify-between border-b border-fg/15 pb-5">
        <p className="type-eyebrow text-fg-muted">Elsewhere</p>
        <p className="text-xs text-fg-muted">Three spaces, one practice.</p>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-fg/15 bg-card">
        {siteConfig.ecosystem.map((room, idx) => (
          <a
            key={room.href}
            href={room.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid gap-2 border-b border-fg/12 px-6 py-5 transition-colors duration-200 last:border-b-0 hover:bg-alt sm:px-8 md:grid-cols-12 md:items-center"
          >
            <div className="flex items-baseline gap-4 md:col-span-5">
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-fg-muted">
                0{idx + 1}
              </span>
              <h3 className="font-display text-xl font-medium text-fg transition-colors group-hover:text-accent">
                {room.gujaratiPrefix && (
                  <span className="mr-1.5 font-gujarati font-normal">
                    {room.gujaratiPrefix}
                  </span>
                )}
                {room.title}
              </h3>
            </div>

            <span className="text-xs text-fg-muted md:col-span-4">
              {room.label}
            </span>

            <span className="text-xs font-medium text-fg-muted transition-colors group-hover:text-fg md:col-span-3 md:text-right">
              {room.urlDisplay}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

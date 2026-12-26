import { ArrowUpRight } from "lucide-react"
import type { ProjectEntry } from "@/lib/cms"

export function PersonalTimeline({
  workTitle,
  projects,
}: {
  workTitle: string
  projects: ProjectEntry[]
}) {
  return (
    <div className="relative mt-8 pl-8">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-1.5 top-1 w-px bg-border/80"
      />
      <div className="flex flex-col gap-8">
        <section className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 top-2 h-px w-8 bg-primary/40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 top-0 size-4 rounded-full border-2 border-primary bg-background ring-4 ring-background"
          />
          <h3 className="text-sm font-medium text-muted-foreground">At work</h3>
          <h4 className="mt-1 text-base font-medium tracking-tight">{workTitle}</h4>
        </section>

        <section className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 top-2 h-px w-8 bg-primary/40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 top-0 size-4 rounded-full border-2 border-primary bg-background ring-4 ring-background"
          />
          <h3 className="text-sm font-medium text-muted-foreground">Outside work</h3>
          <div className="relative ml-1.5 mt-4 border-l border-primary/20 pl-5">
            {projects.map((project) => (
              <a
                key={project.slug}
                href={project.data.url}
                target="_blank"
                rel="noreferrer"
                className="group relative block border-b border-border/50 py-3 last:border-0 first:pt-0"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-6 top-4 size-2 rounded-full bg-background ring-2 ring-primary/40"
                />
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-primary">{project.data.kind}</p>
                    <h4 className="mt-1 font-medium tracking-tight transition-colors group-hover:text-primary">
                      {project.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {project.data.description}
                    </p>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                  />
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

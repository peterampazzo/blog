import Image from "next/image"
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react"
import type { HomepageCopy, ProjectEntry } from "@/lib/cms"

export function PersonalHomepage({
  copy,
  projects,
}: {
  copy: HomepageCopy
  projects: ProjectEntry[]
}) {
  return (
    <>
      <section id="top" className="grid gap-8 py-12 lg:grid-cols-[180px_1fr] lg:gap-12">
        <div className="flex flex-col items-center gap-4 lg:items-start">
          <div className="relative size-[180px] overflow-hidden rounded-full ring-1 ring-border/60">
            <Image
              src="/DSC09226-crop.jpg"
              alt="Pietro outdoors in a blue-and-white striped shirt"
              fill
              priority
              sizes="180px"
              className="object-cover object-center"
            />
          </div>
          <div className="text-center lg:text-left">
            <p className="text-xl font-semibold tracking-tight">Pietro Rampazzo</p>
            <p className="mt-1 flex items-center justify-center gap-1 text-sm text-muted-foreground lg:justify-start">
              <MapPin aria-hidden="true" className="size-3.5" /> {copy.location}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a href="https://github.com/peterampazzo" target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"><Github className="size-4" /></a>
            <a href="https://linkedin.com/in/peterampazzo" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"><Linkedin className="size-4" /></a>
            <a href="mailto:pietro@rampazzo.eu" aria-label="Email" className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"><Mail className="size-4" /></a>
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-4 text-center leading-relaxed text-foreground/90 lg:text-left">
          <h1 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">{copy.headline}</h1>
          <p className="text-[15px] text-muted-foreground">{copy.intro}</p>
          <a href="#projects" className="mx-auto mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-foreground lg:mx-0">
            A few things I&apos;ve made <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </section>

      <section id="projects" className="border-t border-border/40 py-10">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-xl font-semibold tracking-tight">A few projects</h2>
          <p className="text-sm text-muted-foreground">{copy.aside}</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.data.url}
              target="_blank"
              rel="noreferrer"
              className="group rounded-lg border border-border/50 bg-card/40 p-4 transition-colors hover:border-primary/30 hover:bg-primary/5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-primary">{project.data.kind}</p>
                  <h3 className="mt-1 font-medium tracking-tight group-hover:text-primary">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.data.description}</p>
                </div>
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="elsewhere" className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/40 py-8 text-sm">
        <span className="text-muted-foreground">Elsewhere</span>
        <a className="link-quiet" href="https://unsplash.com/@peterampazzo" target="_blank" rel="noreferrer">Photos <ArrowUpRight aria-hidden="true" className="ml-1 inline size-3.5" /></a>
        <a className="link-quiet" href="https://www.instagram.com/marediravioli/" target="_blank" rel="noreferrer">Mare di Ravioli <ArrowUpRight aria-hidden="true" className="ml-1 inline size-3.5" /></a>
      </section>
    </>
  )
}

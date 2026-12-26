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
      <section id="top" className="grid gap-8 py-16 lg:grid-cols-[180px_1fr] lg:gap-12">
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
            <p className="animate-gradient bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-xl font-semibold tracking-tight text-transparent">
              Pietro Rampazzo
            </p>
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
          <p className="text-sm font-medium text-primary">{copy.eyebrow}</p>
          <h1 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">{copy.headline}</h1>
          <p className="text-[15px] text-muted-foreground">{copy.intro}</p>
          <p className="text-sm text-muted-foreground">{copy.note}</p>
          <a href="#projects" className="mx-auto mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-foreground lg:mx-0">
            A few things I&apos;ve made <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </section>

      <section id="projects" className="border-t border-border/40 py-12">
        <div className="mb-7">
          <p className="text-sm font-semibold tracking-tight text-primary">A few open tabs</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight">Things I&apos;ve put into the world</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy.aside}</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.data.url}
              target="_blank"
              rel="noreferrer"
              className="group block rounded-lg border border-border/50 bg-card/40 p-4 transition-all duration-200 hover:border-primary/30 hover:bg-primary/5 hover:shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-primary">{project.data.kind}</p>
                  <h3 className="mt-1 font-medium tracking-tight group-hover:text-primary">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.data.description}</p>
                </div>
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="elsewhere" className="border-t border-border/40 py-12">
        <p className="text-sm font-semibold tracking-tight text-primary">Away from the screen</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">A life outside the tabs.</h2>
        <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-foreground/90">
          <p>Denmark has traded my Dolomites hikes for long bike rides, the occasional run, and finding a good bakery on the way home. I keep a camera close for the bits I might otherwise walk past.</p>
          <p>And sometimes I make fresh pasta with <a className="link-quiet" href="https://www.instagram.com/marediravioli/" target="_blank" rel="noreferrer">Mare di Ravioli</a>—a good excuse to bring people together and raise money for a cause.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1 text-sm font-medium">
            <a className="link-quiet" href="https://unsplash.com/@peterampazzo" target="_blank" rel="noreferrer">A few photos <ArrowUpRight aria-hidden="true" className="ml-1 inline size-3.5" /></a>
            <a className="link-quiet" href="mailto:pietro@rampazzo.eu">Say hello <ArrowUpRight aria-hidden="true" className="ml-1 inline size-3.5" /></a>
          </div>
        </div>
      </section>
    </>
  )
}

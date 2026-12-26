import Image from "next/image"
import { ArrowDownRight, ArrowUpRight, Camera, MapPin } from "lucide-react"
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
      <section id="top" className="grid gap-12 pb-24 pt-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-16 md:pb-32 md:pt-24">
        <div className="flex flex-col items-start">
          <p className="mb-8 flex items-center gap-2 text-sm font-medium text-primary">
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h1 className="max-w-2xl text-balance text-5xl font-medium leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            {copy.headline}
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
            {copy.intro}
          </p>
          <a href="#projects" className="mt-10 inline-flex items-center gap-2 border-b border-primary pb-1 text-sm font-medium text-foreground transition-colors hover:text-primary">
            A few things I&apos;ve made <ArrowDownRight aria-hidden="true" className="size-4" />
          </a>
          <p className="mt-12 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="size-4 text-primary" /> {copy.location}
          </p>
        </div>

        <figure className="relative mx-auto w-full max-w-[430px] md:mx-0 md:ml-auto">
          <div className="relative aspect-[4/5] overflow-hidden bg-muted">
            <Image
              src="/DSC09226-crop.jpg"
              alt="Pietro outdoors in a blue-and-white striped shirt"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 430px"
              className="object-cover object-center"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span>{copy.note}</span>
            <Camera aria-hidden="true" className="size-4" />
          </figcaption>
        </figure>
      </section>

      <section id="projects" className="border-t border-border py-16 md:py-20">
        <div className="mb-10 flex flex-col gap-3 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">A few open tabs</p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight md:text-4xl">Things I&apos;ve put into the world</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {copy.aside}
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {projects.map((project, index) => (
            <a
              key={project.title}
              href={project.data.url}
              target="_blank"
              rel="noreferrer"
              className="group grid gap-3 py-6 transition-colors hover:bg-secondary/60 md:grid-cols-[4rem_1fr_auto] md:items-center md:gap-6 md:px-4"
            >
              <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-primary">{project.data.kind}</p>
                <h3 className="mt-1 text-xl font-medium tracking-tight group-hover:text-primary">{project.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{project.data.description}</p>
              </div>
              <ArrowUpRight aria-hidden="true" className="hidden size-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary md:block" />
            </a>
          ))}
        </div>
      </section>

      <section id="elsewhere" className="grid gap-8 border-t border-border py-16 md:grid-cols-[1fr_1.2fr] md:gap-16 md:py-20">
        <div>
          <p className="text-sm font-medium text-primary">Away from the screen</p>
          <h2 className="mt-2 text-3xl font-medium tracking-tight">A life outside the tabs.</h2>
        </div>
        <div className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground">
          <p>
            Denmark has traded my Dolomites hikes for long bike rides, the occasional run, and finding a good bakery on the way home. I keep a camera close for the bits I might otherwise walk past.
          </p>
          <p>
            And sometimes I make fresh pasta with <a className="link-quiet" href="https://www.instagram.com/marediravioli/" target="_blank" rel="noreferrer">Mare di Ravioli</a>—a good excuse to bring people together and raise money for a cause.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1 text-sm font-medium text-foreground">
            <a className="link-quiet" href="https://unsplash.com/@peterampazzo" target="_blank" rel="noreferrer">A few photos <ArrowUpRight aria-hidden="true" className="ml-1 inline size-3.5" /></a>
            <a className="link-quiet" href="mailto:pietro@rampazzo.eu">Say hello <ArrowUpRight aria-hidden="true" className="ml-1 inline size-3.5" /></a>
          </div>
        </div>
      </section>
    </>
  )
}

import Image from "next/image"
import { ArrowDown, ArrowUpRight, Camera, MapPin } from "lucide-react"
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
      <section id="top" className="grid gap-8 pb-16 pt-8 sm:gap-10 lg:grid-cols-[1fr_0.82fr] lg:items-center lg:gap-12 lg:pb-24 lg:pt-16">
        <div className="order-2 flex flex-col items-start lg:order-1">
          <p className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-primary">
            <span className="size-2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h1 className="max-w-xl text-balance text-4xl font-medium leading-[1.08] tracking-[-0.045em] sm:text-5xl">
            {copy.headline}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            {copy.intro}
          </p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">{copy.note}</p>
          <a href="#projects" className="mt-7 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary transition-colors hover:text-foreground">
            Scroll a little <ArrowDown aria-hidden="true" className="size-4" />
          </a>
          <p className="mt-8 flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <MapPin aria-hidden="true" className="size-3.5 text-primary" /> {copy.location}
          </p>
        </div>

        <figure className="group order-1 lg:order-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-foreground/10 bg-muted shadow-2xl shadow-primary/10 sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/DSC09226-crop.jpg"
              alt="Pietro outdoors in a blue-and-white striped shirt"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-4 pt-16 text-white sm:p-5 sm:pt-20">
              <figcaption className="font-mono text-xs uppercase tracking-wider text-white/85">A small life, lately</figcaption>
              <Camera aria-hidden="true" className="size-4 shrink-0 text-white/80" />
            </div>
          </div>
          <p className="mt-3 text-right font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Copenhagen, Denmark</p>
        </figure>
      </section>

      <section id="projects" className="border-t border-border/50 py-12 sm:py-16">
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Things on the internet</p>
            <h2 className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">A few open tabs</h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{copy.aside}</p>
        </div>
        <div className="divide-y divide-border/50 border-y border-border/50">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.data.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start justify-between gap-5 py-5 transition-colors hover:text-primary sm:py-6"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary/80">{project.data.kind}</p>
                <h3 className="mt-1 text-lg font-medium tracking-tight sm:text-xl">{project.title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground group-hover:text-foreground/75">{project.data.description}</p>
              </div>
              <ArrowUpRight aria-hidden="true" className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
            </a>
          ))}
        </div>
      </section>

      <section id="elsewhere" className="grid gap-5 border-t border-border/50 py-12 sm:py-16 lg:grid-cols-[0.8fr_1fr] lg:gap-12">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Away from the screen</p>
          <h2 className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">The good bits happen offscreen.</h2>
        </div>
        <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground">
          <p>Denmark has traded my Dolomites hikes for long bike rides, the occasional run, and finding a good bakery on the way home. I keep a camera close for the bits I might otherwise walk past.</p>
          <p>And sometimes I make fresh pasta with <a className="link-quiet" href="https://www.instagram.com/marediravioli/" target="_blank" rel="noreferrer">Mare di Ravioli</a>—a good excuse to bring people together and raise money for a cause.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1 font-mono text-xs uppercase tracking-wider text-foreground">
            <a className="link-quiet" href="https://unsplash.com/@peterampazzo" target="_blank" rel="noreferrer">Photos <ArrowUpRight aria-hidden="true" className="ml-1 inline size-3.5" /></a>
            <a className="link-quiet" href="mailto:pietro@rampazzo.eu">Say hello <ArrowUpRight aria-hidden="true" className="ml-1 inline size-3.5" /></a>
          </div>
        </div>
      </section>
    </>
  )
}

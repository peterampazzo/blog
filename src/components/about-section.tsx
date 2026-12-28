import portrait from "@/assets/pietro-portrait.jpg";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-16">
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
        {/* Left column - Photo and social links (sticky on desktop) */}
        <div className="flex flex-col items-center gap-4 lg:sticky lg:top-24 lg:h-fit lg:items-start animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none">
          <div className="relative size-[180px] overflow-hidden rounded-full">
            <img
              src={portrait}
              alt="Pietro Rampazzo"
              width={180}
              height={180}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="text-center lg:text-left">
            <h1 className="text-2xl font-semibold tracking-tight bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              Pietro Rampazzo
            </h1>
            <p className="mt-1 text-muted-foreground">Software Engineer</p>
            <p className="mt-1 flex items-center justify-center gap-1 text-sm text-muted-foreground lg:justify-start">
              <MapPin className="h-3.5 w-3.5" />
              <span>Copenhagen, Denmark</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/peterampazzo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-all hover:bg-primary/10 hover:text-primary"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/peterampazzo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-all hover:bg-primary/10 hover:text-primary"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:pietro@rampazzo.eu"
              className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-all hover:bg-primary/10 hover:text-primary"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Right column - Bio content */}
        <div className="flex-1 space-y-4 text-[0.9375rem] leading-relaxed text-foreground/90 lg:max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 fill-mode-backwards motion-reduce:animate-none">
          <p className="flex items-center justify-center gap-3 text-2xl font-bold text-primary text-center whitespace-nowrap">
            <span className="font-greeting text-5xl leading-none font-normal">Ciao!</span>{" "}
            <span className="text-4xl leading-none">👋</span>
          </p>
          <p>
            I am a Software Engineer based in Copenhagen. My work focuses on bridging the gap
            between <span className="font-semibold">software engineering</span> and{" "}
            <span className="font-semibold">data engineering</span>.
          </p>
          <p>
            Currently on a data modernization journey at Nykredit Wealth &amp; Asset Management,
            where I lead a team building the data platform behind our reporting. The idea is to hide
            the complexity and keep it modular, so it&apos;s easier to migrate and to build new
            things. I&apos;m still hands-on, and an aficionado of open-source tools like dbt and
            Airflow.
          </p>
          <p>
            I moved to Denmark in 2020 to study at DTU, and it has changed my habits. Since the
            country is flat, I&apos;ve traded mountain hiking in the Dolomites for road cycling and
            running. In winter it&apos;s more bouldering, or a sauna with a dip in the Copenhagen
            harbour.
          </p>
          <p>
            Outside of work, I enjoy photography and occasionally publish on{" "}
            <a
              href="https://unsplash.com/@peterampazzo"
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Unsplash
            </a>
            . I also volunteer with{" "}
            <a
              href="https://www.instagram.com/marediravioli/"
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Mare di Ravioli
            </a>
            , sharing an Italian passion for a good cause: making ravioli by hand.
          </p>
        </div>
      </div>
    </section>
  );
}

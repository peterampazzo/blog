import { ArrowUpRight, Plus } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";

import { buildStoryGraph, type StoryGraph } from "@/lib/story-graph";

type Branch = "work" | "community" | "side";

const branchLabels: Record<Branch, string> = {
  work: "Software & data",
  community: "Community",
  side: "Side projects",
};

function ArticleLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary hover:underline"
    >
      {children}
    </a>
  );
}

const story: {
  title: string;
  branch: Branch;
  subtitle: string;
  description: ReactNode;
  link: string;
}[] = [
  {
    title: "Hygge i København",
    branch: "side",
    subtitle: "My Copenhagen guide for friends and family.",
    description:
      "When friends and family come to visit, they all ask me where to go. This started as a note I kept sharing, with places and tips I've collected over time. I had fun turning it into something more interactive and easier to share, with a bit of AI help.",
    link: "https://hygge.peterampazzo.com",
  },
  {
    title: "Ordsamling",
    branch: "side",
    subtitle: "A pocket notebook for my Danish.",
    description:
      "I remember things best by writing them down, but paper is hard to carry everywhere. Apps like Duolingo often didn't match the words I met at school or in daily life, so I built my own notebook. I add new words, keep track of the grammar, and quiz myself on the ones I keep forgetting.",
    link: "https://ordsamling.pages.dev/",
  },
  {
    title: "Mare di Ravioli",
    branch: "community",
    subtitle: "Saving the oceans, one raviolo at a time.",
    description:
      "Making ravioli is an Italian passion, and here it's also a way to volunteer. We get together in Copenhagen to roll, fill and seal each one by hand, and all proceeds go to ocean conservation. It's my favourite way of turning hygge into ravioli.",
    link: "https://www.instagram.com/marediravioli/",
  },
  {
    title: "Living in Denmark",
    branch: "community",
    subtitle: "The links I wish I'd had when I moved.",
    description:
      "My main struggle here was finding a place to live, and this list grew out of that search. I kept adding what I found useful along the way: taxes, transport, events, learning Danish. I still share it with anyone who has just arrived, and it's open source.",
    link: "https://github.com/peterampazzo/living-in-denmark",
  },
  {
    title: "App Reviews Scraper",
    branch: "work",
    subtitle: "What people say about the apps they use.",
    description: (
      <>
        App reviews say a lot about how people experience the apps they use, but they&apos;re hard
        to study one page at a time. This Python tool collects them from the App Store and Google
        Play for academic research. The work has been cited by{" "}
        <ArticleLink href="https://www.bbc.co.uk/programmes/w3ct73rf">BBC News</ArticleLink> and{" "}
        <ArticleLink href="https://www.thetimes.com/life-style/health-fitness/article/menstrual-cycle-app-track-women-mr7nqnsbn">
          The Times
        </ArticleLink>
        .
      </>
    ),
    link: "https://github.com/peterampazzo/app-reviews-scraper",
  },
  {
    title: "OpenStreetMap POIs",
    branch: "work",
    subtitle: "What's around when a bike ride starts or ends?",
    description:
      "While studying where bike rides start and end, I wanted to know what was around each pickup and drop-off: a station, a school, a bar? I wrote this Python package to get the points of interest for any area from OpenStreetMap.",
    link: "https://github.com/peterampazzo/osm-poi",
  },
  {
    title: "Movi by Mobike",
    branch: "work",
    subtitle: "Who rides shared bikes in Padova, and when.",
    description:
      "Every shared bike ride leaves a trace: where it started, where it ended and how long it took. I used anonymised trips from Padova to understand who the active users were, and how much rain and temperature changed their habits.",
    link: "https://osf.io/preprints/socarxiv/bd8p4",
  },
  {
    title: "VirtualDojo",
    branch: "community",
    subtitle: "Keeping our CoderDojo going from home.",
    description:
      "When COVID restrictions in Italy stopped us from meeting in person, we wanted to keep going from home. Together with other CoderDojo mentors, we built one place for the whole session: video rooms on Jitsi Meet, shared documents, and an easy way for mentors to move kids between rooms.",
    link: "https://github.com/virtualdojo/virtualdojo-rooms",
  },
  {
    title: "200 Metri da Casa",
    branch: "community",
    subtitle: "How far is 200 metres from home?",
    description: (
      <>
        In March 2020, people in Veneto and Lombardy could only go for a walk within 200 metres of
        home. But how far is that, really? I made a simple map that draws the circle around you. My
        university,{" "}
        <ArticleLink href="https://www.unive.it/pag/14024/?tx_news_pi1[news]=8760&cHash=ff9e0265f00124248397a6e2b9340aae">
          Ca&apos; Foscari
        </ArticleLink>
        , wrote about it, and so did{" "}
        <ArticleLink href="https://www.ilgazzettino.it/nordest/venezia/coronavirus_mappa_200_metri_da_casa_calcola-5141783.html">
          Il Gazzettino
        </ArticleLink>
        ,{" "}
        <ArticleLink href="https://www.corrieredellosport.it/news/altri-sport/running/2020/04/09-68714327/restrizioni_nasce_la_app_per_rimanere_nei_200_metri_da_casa_">
          Corriere dello Sport
        </ArticleLink>{" "}
        and{" "}
        <ArticleLink href="https://www.runnersworld.com/it/news/a9250/coronavirus-come-misurare-la-distanza-dei-200-metri-da-casa/">
          Runner&apos;s World Italy
        </ArticleLink>
        .
      </>
    ),
    link: "https://github.com/peterampazzo/200-metri-da-casa",
  },
];

/** Distance from the top of `container` to the top of `element`, unaffected by transforms or scrolling. */
function offsetTopWithin(element: HTMLElement, container: HTMLElement) {
  let top = 0;
  let current: HTMLElement | null = element;
  while (current && current !== container) {
    top += current.offsetTop;
    current = current.offsetParent instanceof HTMLElement ? current.offsetParent : null;
  }
  return top;
}

export function ProjectsSection() {
  const container = useRef<HTMLDivElement>(null);
  const [graph, setGraph] = useState<StoryGraph | null>(null);
  const [open, setOpen] = useState<readonly boolean[]>(() => story.map(() => false));

  // One SVG, recomputed from where the milestones really are whenever anything changes size.
  useLayoutEffect(() => {
    const element = container.current;
    if (!element) return;
    let signature = "";

    const measure = (sync: boolean) => {
      const headings = Array.from(
        element.querySelectorAll<HTMLElement>("[data-milestone-heading]"),
      );
      const input = {
        height: element.offsetHeight,
        gutter: Number.parseFloat(getComputedStyle(element).paddingLeft) || 0,
        nodes: headings.map((heading, index) => ({
          branch: story[index]?.branch ?? "work",
          y: offsetTopWithin(heading, element) + heading.offsetHeight / 2,
        })),
      };
      const next = JSON.stringify(input);
      if (next === signature) return;
      signature = next;
      const update = () => setGraph(buildStoryGraph(input));
      // Resize callbacks run just before the browser paints: commit now so lines never lag a frame behind.
      if (sync) flushSync(update);
      else update();
    };

    measure(false);
    const observer = new ResizeObserver(() => measure(true));
    observer.observe(element);
    element.querySelectorAll(".milestone").forEach((item) => observer.observe(item));
    void document.fonts?.ready.then(() => measure(false));
    return () => observer.disconnect();
  }, []);

  // Milestones below the fold fade in as they are reached, like the intro does on load.
  useEffect(() => {
    const element = container.current;
    if (!element || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.removeAttribute("data-reveal");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    element.querySelectorAll<HTMLElement>(".milestone").forEach((item) => {
      if (item.getBoundingClientRect().top > window.innerHeight)
        item.setAttribute("data-reveal", "pending");
      observer.observe(item);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-16">
      <h2 className="text-lg font-semibold tracking-tight bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
        Projects
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Some things I&apos;ve built and contributed to
      </p>

      <ul
        className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground"
        aria-label="Branches"
      >
        {(Object.keys(branchLabels) as Branch[]).map((branch) => (
          <li key={branch} className={`branch-${branch} flex items-center gap-2`}>
            <span className="h-2 w-2 rounded-full bg-(--branch)" aria-hidden="true" />
            {branchLabels[branch]}
          </li>
        ))}
      </ul>

      <div
        ref={container}
        data-story-path
        className="relative mt-4 flex flex-col gap-4 py-8 pl-[60px] sm:pl-[88px]"
      >
        {graph && (
          <svg
            className="story-graph"
            width={graph.width}
            height={graph.height}
            aria-hidden="true"
            focusable="false"
          >
            <path className="story-main" d={graph.main} />
            {graph.branches.map((branch) => (
              <g key={`links-${branch.id}`} className={`branch-${branch.id}`}>
                {branch.nodes.map((node) => (
                  <path key={node.index} className="story-link" d={node.link} />
                ))}
              </g>
            ))}
            {graph.branches.map((branch) => (
              <g key={branch.id} className={`branch-${branch.id}`}>
                <path className="story-halo" d={branch.path} />
                <path className="story-branch" data-branch={branch.id} d={branch.path} />
              </g>
            ))}
            <circle className="story-end" cx={graph.mainX} cy={graph.top} r={4} />
            <circle className="story-end" cx={graph.mainX} cy={graph.bottom} r={4} />
            {graph.branches.map((branch) => (
              <g key={`nodes-${branch.id}`} className={`branch-${branch.id}`}>
                <circle className="story-junction" cx={graph.mainX} cy={branch.forkY} r={3} />
                <circle className="story-junction" cx={graph.mainX} cy={branch.mergeY} r={3} />
                {branch.nodes.map((node) => (
                  <circle
                    key={node.index}
                    className="story-node"
                    data-node-index={node.index}
                    data-open={open[node.index] ? "true" : "false"}
                    cx={branch.x}
                    cy={node.y}
                    r={5}
                  />
                ))}
              </g>
            ))}
          </svg>
        )}

        {story.map((project, index) => (
          <details
            key={project.title}
            className={`milestone group branch-${project.branch} rounded-lg border border-(--milestone-border) bg-muted/40 hover:border-primary hover:bg-primary/10 hover:shadow-sm open:border-primary open:bg-primary/10`}
            onFocus={(event) => event.currentTarget.removeAttribute("data-reveal")}
            onToggle={(event) => {
              const isOpen = event.currentTarget.open;
              setOpen((current) => current.map((value, i) => (i === index ? isOpen : value)));
            }}
          >
            <summary
              data-milestone-heading
              className="flex cursor-pointer items-start justify-between gap-4 rounded-lg p-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-(--branch)">
                  {branchLabels[project.branch]}
                </span>
                <span className="mt-1 block font-medium">{project.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{project.subtitle}</span>
              </span>
              <Plus
                className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45 group-open:text-primary"
                aria-hidden="true"
              />
            </summary>
            <div className="px-4 pb-4">
              <p className="text-sm text-muted-foreground">{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm text-primary hover:underline"
              >
                Visit {project.title}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

import { ArrowUpRight, Plus } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { buildStoryGraph, type StoryGraph } from "@/lib/story-graph";

type Branch = "work" | "community" | "side";

const branchLabels: Record<Branch, string> = {
  work: "Software & data",
  community: "Community",
  side: "Side projects",
};

const story: {
  title: string;
  branch: Branch;
  subtitle: string;
  description: string;
  link: string;
}[] = [
  {
    title: "A little hygge",
    branch: "side",
    subtitle: "A small corner of life in Denmark.",
    description: "A little more of my Danish everyday life, over on hygge.peterampazzo.com.",
    link: "https://hygge.peterampazzo.com",
  },
  {
    title: "Ordsamling",
    branch: "side",
    subtitle: "Finding the words, one Danish day at a time.",
    description:
      "An AI-native development experiment: a Danish learning app built to capture and practice new words. It features an interactive Quiz system and a decoupled Google Sheets API backend.",
    link: "https://ordsamling.pages.dev/",
  },
  {
    title: "Mare di Ravioli",
    branch: "community",
    subtitle: "Homemade pasta for a good cause.",
    description:
      "Turning hygge into ravioli: making homemade pasta and bringing people together for a good cause.",
    link: "https://www.instagram.com/marediravioli/",
  },
  {
    title: "Living in Denmark",
    branch: "community",
    subtitle: "Sharing what makes settling in a little easier.",
    description:
      "A curated open-source repository of essential resources for expats. Features practical guides on housing, documentation, and local integration.",
    link: "https://github.com/peterampazzo/living-in-denmark",
  },
  {
    title: "OpenStreetMap POIs",
    branch: "work",
    subtitle: "A small tool for exploring places through data.",
    description:
      "A Python package designed to automate the retrieval of Points of Interest. Utilizes OverPy and GeoPandas to query the OSM API within specific polygons.",
    link: "https://github.com/peterampazzo/osm-poi",
  },
  {
    title: "Movi by Mobike",
    branch: "work",
    subtitle: "Making sense of how a city moves.",
    description:
      "A data science study analyzing urban mobility patterns in Padova. Leverages descriptive and cluster analysis to optimize bike-sharing fleet distribution.",
    link: "https://osf.io/preprints/socarxiv/bd8p4",
  },
  {
    title: "VirtualDojo",
    branch: "community",
    subtitle: "Keeping young minds connected and curious.",
    description:
      "A custom dashboard for CoderDojo Padova to facilitate online learning. Integrates the Jitsi Meet API to manage multiple virtual classrooms in one place.",
    link: "https://github.com/virtualdojo/virtualdojo-rooms",
  },
  {
    title: "200 Metri da Casa",
    branch: "community",
    subtitle: "Helping people find their way during lockdown.",
    description:
      "A viral interactive map helping citizens visualize lockdown radius restrictions. Built with Leaflet.js and featured in major national news outlets.",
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

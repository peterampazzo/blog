import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/header";
import { AboutSection } from "@/components/about-section";
import { ProjectsSection } from "@/components/projects-section";
import { Footer } from "@/components/footer";

const title = "Pietro Rampazzo - Software Engineer";
const description =
  "Personal website of Pietro Rampazzo. Software engineer passionate about data engineering, open source, and building great products.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:text-primary"
      >
        Skip to content
      </a>

      {/* Animated gradient background blobs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="animate-float absolute -left-40 -top-40 h-80 w-80 rounded-full bg-gradient-to-br from-primary/30 to-blue-400/20 blur-3xl" />
        <div className="animate-float-delayed absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-gradient-to-bl from-primary/20 to-cyan-400/20 blur-3xl" />
        <div className="animate-pulse-soft absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-gradient-to-t from-primary/15 to-indigo-400/10 blur-3xl" />
      </div>

      {/* Subtle dot pattern overlay */}
      <div className="pointer-events-none fixed inset-0 -z-10 dot-pattern" aria-hidden="true" />

      <Header />
      <main id="main-content" className="relative mx-auto max-w-2xl px-6 pt-14 pb-12">
        <AboutSection />
        <hr className="border-border/40" />
        <ProjectsSection />
      </main>
      <footer className="relative mx-auto max-w-2xl px-6">
        <Footer />
      </footer>
    </div>
  );
}

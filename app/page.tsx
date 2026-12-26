import { notFound } from "next/navigation"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { PersonalHomepage } from "@/components/personal-homepage"
import { cms } from "@/lib/cms"

export default async function Home() {
  const [homepage, projects] = await Promise.all([
    cms.getEntry("homepage", "home"),
    cms.getEntries("projects"),
  ])

  if (!homepage) notFound()

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="animate-float absolute -left-40 -top-40 h-80 w-80 rounded-full bg-gradient-to-br from-primary/30 to-blue-400/20 blur-3xl" />
        <div className="animate-float-delayed absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-gradient-to-bl from-primary/20 to-cyan-400/20 blur-3xl" />
        <div className="animate-pulse-soft absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-gradient-to-t from-primary/15 to-indigo-400/10 blur-3xl" />
      </div>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 dot-pattern" />
      <Header />
      <main className="relative z-10 mx-auto max-w-2xl px-6 pb-12 pt-14">
        <PersonalHomepage copy={homepage.data} projects={projects} />
      </main>
      <div className="relative z-10 mx-auto max-w-2xl px-6">
        <Footer />
      </div>
    </div>
  )
}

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
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-6xl px-6 pt-16 sm:px-8 md:px-12">
        <PersonalHomepage copy={homepage.data} projects={projects} />
      </main>
      <div className="mx-auto max-w-6xl px-6 sm:px-8 md:px-12">
        <Footer />
      </div>
    </div>
  )
}

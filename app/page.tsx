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
    <div className="relative z-10 isolate min-h-screen">
      <div aria-hidden="true" className="scroll-radiance" />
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

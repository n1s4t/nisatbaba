import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Skills } from "@/components/sections/skills"
import { Projects } from "@/components/sections/projects"
import { Experience } from "@/components/sections/experience"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { GridBackground } from "@/components/grid-background"
import { Particles } from "@/components/particles"

export default function Home() {
  return (
    <main className="relative">
      <GridBackground />
      <Particles />
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </main>
  )
}

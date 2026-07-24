import { MeshBackground } from "@/components/site/mesh-background"
import { Navbar } from "@/components/site/navbar"
import { Hero } from "@/components/landing/hero"
import { ToolsGrid } from "@/components/landing/tools-grid"
import { Showcase } from "@/components/landing/showcase"
import { Pricing } from "@/components/landing/pricing"
import { Footer } from "@/components/landing/footer"
import { StatsBand } from "@/components/landing/stats-band"

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <MeshBackground />
      <Navbar />
      <Hero />
      <StatsBand />
      <ToolsGrid />
      <Showcase />
      <Pricing />
      <Footer />
    </main>
  )
}

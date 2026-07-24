import { Navbar } from "@/components/site/navbar"
import { MeshBackground } from "@/components/site/mesh-background"
import { DashboardView } from "@/components/dashboard/dashboard-view"

export const metadata = {
  title: "Dashboard — AM Labs",
  description: "Your AM Labs AI studio dashboard.",
}

export default function DashboardPage() {
  return (
    <main className="relative min-h-screen">
      <MeshBackground />
      <Navbar />
      <DashboardView />
    </main>
  )
}

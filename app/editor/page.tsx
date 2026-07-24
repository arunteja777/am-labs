import { Navbar } from "@/components/site/navbar"
import { MeshBackground } from "@/components/site/mesh-background"
import { EditorWorkspace } from "@/components/editor/editor-workspace"

export const metadata = {
  title: "AI Studio — AM Labs",
  description: "Edit your photos with AM Labs' premium AI tools.",
}

export default async function EditorPage({
  searchParams,
}: {
  searchParams: Promise<{ tool?: string }>
}) {
  const { tool } = await searchParams
  return (
    <main className="relative min-h-screen">
      <MeshBackground />
      <Navbar />
      <EditorWorkspace initialTool={tool} />
    </main>
  )
}

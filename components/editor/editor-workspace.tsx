"use client"

import { useState, useCallback, useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Download, RotateCcw, Sparkles, Wand2, X } from "lucide-react"
import { tools } from "@/lib/tools"
import { processImage } from "@/lib/process-image"
import { Button } from "@/components/ui/button"
import { Uploader } from "@/components/editor/uploader"
import { cn } from "@/lib/utils"

const stages = ["Analyzing pixels", "Detecting subject", "Applying AI model", "Finalizing"]

export function EditorWorkspace({ initialTool }: { initialTool?: string }) {
  const [image, setImage] = useState<string | null>(null)
  const [result, setResult] = useState<string | null>(null)
  const [activeTool, setActiveTool] = useState<string>(initialTool ?? "enhance-hd")
  const [processing, setProcessing] = useState(false)
  const [stage, setStage] = useState(0)

  useEffect(() => {
    if (initialTool && tools.some((t) => t.id === initialTool)) setActiveTool(initialTool)
  }, [initialTool])

  const run = useCallback(async () => {
    if (!image) return
    setProcessing(true)
    setResult(null)
    setStage(0)
    const timers = stages.map((_, i) =>
      setTimeout(() => setStage(i), i * 550),
    )
    try {
      // Kick off processing alongside the staged progress for a premium feel.
      const [out] = await Promise.all([
        processImage(activeTool, image),
        new Promise((r) => setTimeout(r, stages.length * 550)),
      ])
      setResult(out)
    } finally {
      timers.forEach(clearTimeout)
      setProcessing(false)
    }
  }, [image, activeTool])

  const reset = () => {
    setImage(null)
    setResult(null)
    setProcessing(false)
  }

  const download = () => {
    if (!result) return
    const a = document.createElement("a")
    a.href = result
    a.download = `am-labs-${activeTool}.png`
    a.click()
  }

  const current = tools.find((t) => t.id === activeTool)

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-24 sm:px-6">
      <div className="mb-6 flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">AI Studio</h1>
        <p className="text-sm text-muted-foreground">
          Upload an image, pick a tool, and let AM Labs do the rest.
        </p>
      </div>

      {!image ? (
        <Uploader onImage={setImage} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Canvas */}
          <div className="glass-strong relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-3xl p-3 sm:min-h-[520px]">
            <div className="relative h-full w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={result ?? image}
                alt={result ? "Edited result" : "Original upload"}
                className="mx-auto max-h-[480px] w-auto rounded-2xl object-contain"
              />

              <AnimatePresence>
                {processing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 grid place-items-center rounded-2xl bg-background/70 backdrop-blur-md"
                  >
                    <div className="flex flex-col items-center gap-4">
                      <div className="relative h-16 w-16">
                        <motion.span
                          className="absolute inset-0 rounded-full border-2 border-primary/30 border-t-primary"
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        />
                        <Sparkles className="absolute inset-0 m-auto h-6 w-6 text-primary" />
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium">{stages[stage]}…</p>
                        <div className="mt-2 h-1.5 w-40 overflow-hidden rounded-full bg-muted">
                          <motion.div
                            className="h-full rounded-full bg-primary"
                            initial={{ width: "0%" }}
                            animate={{ width: `${((stage + 1) / stages.length) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {result && !processing && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                >
                  <Sparkles className="h-3.5 w-3.5 text-primary" /> Edited with {current?.name}
                </motion.span>
              )}

              <button
                onClick={reset}
                aria-label="Remove image"
                className="glass absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full transition-transform hover:scale-105"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-4">
            <div className="glass-strong rounded-3xl p-4">
              <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                Choose a tool
              </p>
              <div className="grid max-h-[320px] grid-cols-1 gap-2 overflow-y-auto pr-1">
                {tools.map((tool) => {
                  const Icon = tool.icon
                  const active = tool.id === activeTool
                  return (
                    <button
                      key={tool.id}
                      onClick={() => {
                        setActiveTool(tool.id)
                        setResult(null)
                      }}
                      className={cn(
                        "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-all",
                        active ? "bg-primary text-primary-foreground shadow-md" : "hover:bg-secondary",
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-9 w-9 shrink-0 place-items-center rounded-xl",
                          active ? "bg-primary-foreground/15" : "bg-secondary",
                        )}
                      >
                        <Icon className="h-4.5 w-4.5" style={active ? undefined : { color: tool.accent }} />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium">{tool.name}</span>
                        <span
                          className={cn(
                            "block truncate text-xs",
                            active ? "text-primary-foreground/70" : "text-muted-foreground",
                          )}
                        >
                          {tool.category}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="glass-strong flex flex-col gap-3 rounded-3xl p-4">
              <Button size="lg" onClick={run} disabled={processing}>
                <Wand2 className="h-4 w-4" />
                {processing ? "Processing…" : result ? "Re-run" : "Apply AI"}
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="glass" onClick={() => setResult(null)} disabled={!result || processing}>
                  <RotateCcw className="h-4 w-4" />
                  Original
                </Button>
                <Button variant="glass" onClick={download} disabled={!result || processing}>
                  <Download className="h-4 w-4" />
                  Save
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

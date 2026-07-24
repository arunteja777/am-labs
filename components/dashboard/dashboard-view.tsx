"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowUpRight, ImagePlus, Images, Sparkles, Timer, Zap } from "lucide-react"
import { tools } from "@/lib/tools"
import { StatCard } from "@/components/dashboard/stat-card"
import { Button } from "@/components/ui/button"

const stats = [
  { icon: Images, label: "Images edited", value: "1,284", delta: "+12%", accent: "#6366f1" },
  { icon: Zap, label: "Credits left", value: "860", delta: "Pro", accent: "#22c55e" },
  { icon: Timer, label: "Avg. time", value: "2.4s", delta: "-0.3s", accent: "#f59e0b" },
  { icon: Sparkles, label: "AI runs today", value: "37", delta: "+8", accent: "#ec4899" },
]

const recent = [
  { src: "/showcase/cinematic.png", tool: "Cinematic Style", time: "2m ago" },
  { src: "/showcase/ghibli.png", tool: "Ghibli Style", time: "18m ago" },
  { src: "/showcase/wedding.png", tool: "Wedding Background", time: "1h ago" },
  { src: "/showcase/heaven.png", tool: "Heaven Background", time: "3h ago" },
  { src: "/showcase/passport.png", tool: "Passport Photo", time: "5h ago" },
  { src: "/showcase/portrait.png", tool: "AI Enhance HD", time: "Yesterday" },
]

const usage = [
  { name: "AI Enhance HD", pct: 82 },
  { name: "Background Remover", pct: 64 },
  { name: "Cinematic Style", pct: 48 },
  { name: "Face Restore", pct: 33 },
]

export function DashboardView() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-24 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Welcome back, creator
          </motion.h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Here&apos;s what&apos;s happening in your AM Labs studio.
          </p>
        </div>
        <Button asChild size="lg">
          <Link href="/editor">
            <ImagePlus className="h-4 w-4" />
            New edit
          </Link>
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <StatCard key={s.label} index={i} {...s} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* Recent edits */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-strong rounded-3xl p-5"
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent edits</h2>
            <Link
              href="/editor"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Open studio <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {recent.map((item, i) => (
              <motion.div
                key={item.src + i}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                className="group relative overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-square">
                  <Image src={item.src} alt={item.tool} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                  <p className="text-xs font-medium text-white">{item.tool}</p>
                  <p className="text-[11px] text-white/70">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Sidebar */}
        <div className="flex flex-col gap-6">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-strong rounded-3xl p-5"
          >
            <h2 className="mb-4 text-lg font-semibold">Tool usage</h2>
            <div className="flex flex-col gap-4">
              {usage.map((u) => (
                <div key={u.name}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium">{u.name}</span>
                    <span className="text-muted-foreground">{u.pct}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${u.pct}%` }}
                      transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full bg-primary"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-strong rounded-3xl p-5"
          >
            <h2 className="mb-4 text-lg font-semibold">Quick tools</h2>
            <div className="grid grid-cols-2 gap-2">
              {tools.slice(0, 6).map((tool) => {
                const Icon = tool.icon
                return (
                  <Link
                    key={tool.id}
                    href={`/editor?tool=${tool.id}`}
                    className="flex items-center gap-2 rounded-2xl bg-secondary/60 px-3 py-2.5 text-sm transition-colors hover:bg-secondary"
                  >
                    <Icon className="h-4 w-4 shrink-0" style={{ color: tool.accent }} />
                    <span className="truncate">{tool.name}</span>
                  </Link>
                )
              })}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  )
}

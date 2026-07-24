"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

export function StatCard({
  icon: Icon,
  label,
  value,
  delta,
  accent,
  index = 0,
}: {
  icon: LucideIcon
  label: string
  value: string
  delta: string
  accent: string
  index?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="glass-strong relative overflow-hidden rounded-3xl p-5"
    >
      <div
        className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-20 blur-2xl"
        style={{ background: accent }}
      />
      <div className="flex items-center justify-between">
        <span
          className="grid h-11 w-11 place-items-center rounded-2xl"
          style={{ background: `color-mix(in oklch, ${accent}, transparent 82%)` }}
        >
          <Icon className="h-5 w-5" style={{ color: accent }} />
        </span>
        <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
          {delta}
        </span>
      </div>
      <p className="mt-4 text-2xl font-semibold tracking-tight">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </motion.div>
  )
}

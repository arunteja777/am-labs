"use client"

import { motion } from "framer-motion"

const stats = [
  { value: "120K+", label: "Creators" },
  { value: "9.4M", label: "Photos edited" },
  { value: "1.8s", label: "Avg. render" },
  { value: "4.9/5", label: "User rating" },
]

export function StatsBand() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass grid grid-cols-2 gap-4 rounded-3xl px-6 py-8 sm:grid-cols-4"
      >
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="text-center"
          >
            <p className="text-3xl font-semibold tracking-tight sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

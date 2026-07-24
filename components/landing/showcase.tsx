"use client"

import Image from "next/image"
import { useRef, useState, useCallback } from "react"
import { motion } from "framer-motion"
import { MoveHorizontal } from "lucide-react"

const styles = [
  { src: "/showcase/ghibli.png", label: "Ghibli Style" },
  { src: "/showcase/cinematic.png", label: "Cinematic" },
  { src: "/showcase/wedding.png", label: "Wedding" },
]

function BeforeAfter() {
  const [pos, setPos] = useState(55)
  const ref = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const update = useCallback((clientX: number) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const p = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(100, Math.max(0, p)))
  }, [])

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-3xl"
      onPointerDown={(e) => {
        dragging.current = true
        update(e.clientX)
      }}
      onPointerMove={(e) => dragging.current && update(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerLeave={() => (dragging.current = false)}
    >
      <Image
        src="/showcase/cinematic.png"
        alt="Edited result"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <Image
          src="/showcase/portrait.png"
          alt="Original photo"
          fill
          className="object-cover"
          style={{ maxWidth: "none", width: `${ref.current?.offsetWidth ?? 600}px` }}
        />
        <span className="glass absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs font-medium">
          Before
        </span>
      </div>
      <span className="glass absolute bottom-3 right-3 rounded-full px-3 py-1 text-xs font-medium">
        After
      </span>
      <div
        className="absolute inset-y-0 flex w-0.5 items-center justify-center bg-white"
        style={{ left: `${pos}%` }}
      >
        <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-black shadow-lg">
          <MoveHorizontal className="h-5 w-5" />
        </span>
      </div>
    </div>
  )
}

export function Showcase() {
  return (
    <section id="showcase" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            See the transformation
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-4 max-w-md text-pretty text-muted-foreground"
          >
            Drag the handle to compare the original with an AM Labs edit. Studio-quality
            results, zero manual masking.
          </motion.p>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {styles.map((s) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass overflow-hidden rounded-2xl p-1.5"
              >
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <Image src={s.src} alt={s.label} fill className="object-cover" />
                </div>
                <p className="py-2 text-center text-xs font-medium text-muted-foreground">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong rounded-[1.75rem] p-2 shadow-2xl"
        >
          <BeforeAfter />
        </motion.div>
      </div>
    </section>
  )
}

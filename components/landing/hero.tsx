"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Sparkles, ArrowRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function Hero() {
  return (
    <section className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-16 pt-32 text-center sm:px-6 sm:pt-40">
      <motion.div variants={fadeUp} custom={0} initial="hidden" animate="show">
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Powered by next-gen image models
        </span>
      </motion.div>

      <motion.h1
        variants={fadeUp}
        custom={1}
        initial="hidden"
        animate="show"
        className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
      >
        Edit photos like magic
        <br />
        <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
          with AM Labs AI
        </span>
      </motion.h1>

      <motion.p
        variants={fadeUp}
        custom={2}
        initial="hidden"
        animate="show"
        className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
      >
        A premium AI studio in your pocket. Remove backgrounds, restore faces, enhance to HD,
        and reimagine any photo with cinematic, Ghibli, wedding and heaven styles — in seconds.
      </motion.p>

      <motion.div
        variants={fadeUp}
        custom={3}
        initial="hidden"
        animate="show"
        className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
      >
        <Link href="/editor">
          <Button size="lg" className="group">
            Start editing free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
        <Link href="/#tools">
          <Button size="lg" variant="glass">
            Explore tools
          </Button>
        </Link>
      </motion.div>

      <motion.div
        variants={fadeUp}
        custom={4}
        initial="hidden"
        animate="show"
        className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"
      >
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-accent text-accent" />
          ))}
        </div>
        Loved by 120,000+ creators
      </motion.div>

      {/* Hero visual */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-16 w-full max-w-4xl"
      >
        <div className="glass-strong overflow-hidden rounded-3xl p-2 shadow-2xl">
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src="/showcase/portrait.png"
              alt="AI edited studio portrait preview"
              width={1200}
              height={750}
              className="h-auto w-full object-cover"
              priority
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-2 bg-gradient-to-t from-black/50 to-transparent p-4">
              {["Background Removed", "Enhanced HD", "Face Restored"].map((chip) => (
                <span
                  key={chip}
                  className="glass rounded-full px-3 py-1 text-xs font-medium text-white"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="glass-strong absolute -left-4 top-10 hidden rounded-2xl px-4 py-3 sm:block"
        >
          <p className="text-xs text-muted-foreground">Processing</p>
          <p className="text-sm font-semibold">4K Upscale ✦ 1.8s</p>
        </motion.div>

        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="glass-strong absolute -right-4 bottom-16 hidden rounded-2xl px-4 py-3 sm:block"
        >
          <p className="text-xs text-muted-foreground">Auto detect</p>
          <p className="text-sm font-semibold">Subject ✦ 99.2%</p>
        </motion.div>
      </motion.div>
    </section>
  )
}

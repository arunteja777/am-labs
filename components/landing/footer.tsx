"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/site/logo"

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-strong relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12"
      >
        <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-accent/30 blur-3xl" />
        <h2 className="relative text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Your next masterpiece is one tap away
        </h2>
        <p className="relative mx-auto mt-4 max-w-md text-pretty text-muted-foreground">
          Join over 120,000 creators editing photos with AM Labs AI.
        </p>
        <div className="relative mt-8 flex justify-center">
          <Link href="/editor">
            <Button size="lg" className="group">
              Launch the studio
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </motion.div>

      <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-border pt-8 sm:flex-row">
        <Logo />
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <Link href="/#tools" className="hover:text-foreground">Tools</Link>
          <Link href="/#pricing" className="hover:text-foreground">Pricing</Link>
          <Link href="/dashboard" className="hover:text-foreground">Dashboard</Link>
          <Link href="/editor" className="hover:text-foreground">Studio</Link>
        </nav>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} AM Labs
        </p>
      </div>
    </footer>
  )
}

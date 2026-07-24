"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: ["5 edits per day", "HD exports", "Basic tools", "Watermark-free"],
    cta: "Get started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$12",
    period: "per month",
    features: [
      "Unlimited edits",
      "4K AI upscaling",
      "All 10 premium tools",
      "Priority processing",
      "Batch editing",
    ],
    cta: "Go Pro",
    highlighted: true,
  },
  {
    name: "Studio",
    price: "$39",
    period: "per month",
    features: ["Everything in Pro", "API access", "Team workspace", "Custom style models"],
    cta: "Contact sales",
    highlighted: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Simple, premium pricing
        </h2>
        <p className="mt-4 text-pretty text-muted-foreground">
          Start free. Upgrade when you are ready for unlimited pro-grade edits.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className={cn(
              "relative flex flex-col rounded-3xl p-6",
              plan.highlighted
                ? "glass-strong ring-2 ring-primary"
                : "glass",
            )}
          >
            {plan.highlighted && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                Most popular
              </span>
            )}
            <h3 className="text-lg font-semibold">{plan.name}</h3>
            <div className="mt-3 flex items-end gap-1">
              <span className="text-4xl font-semibold tracking-tight">{plan.price}</span>
              <span className="mb-1 text-sm text-muted-foreground">/ {plan.period}</span>
            </div>
            <ul className="mt-6 flex flex-col gap-3">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/15 text-primary">
                    <Check className="h-3 w-3" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <Link href="/editor" className="mt-8">
              <Button
                className="w-full"
                variant={plan.highlighted ? "primary" : "glass"}
              >
                {plan.cta}
              </Button>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

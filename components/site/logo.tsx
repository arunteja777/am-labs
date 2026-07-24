import Link from "next/link"
import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5 group", className)}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform group-hover:scale-105">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M12 3 4 8v8l8 5 8-5V8l-8-5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="m8 13 2.5-3 2 2.2L15 9l1.5 5.5H7.5L8 13Z" fill="currentColor" />
        </svg>
      </span>
      <span className="text-lg font-semibold tracking-tight">
        AM <span className="text-muted-foreground">Labs</span>
      </span>
    </Link>
  )
}

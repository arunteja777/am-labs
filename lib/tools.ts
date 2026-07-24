import type { LucideIcon } from "lucide-react"
import {
  Scissors,
  Replace,
  Sparkles,
  Clapperboard,
  Heart,
  Sun,
  IdCard,
  Wand2,
  ScanFace,
  Eraser,
} from "lucide-react"

export type Tool = {
  id: string
  name: string
  tagline: string
  description: string
  icon: LucideIcon
  accent: string
  category: "Enhance" | "Background" | "Style" | "Utility"
}

export const tools: Tool[] = [
  {
    id: "bg-remove",
    name: "AI Background Remover",
    tagline: "Cut out subjects instantly",
    description: "Detects the subject and removes the background with pixel-perfect edges.",
    icon: Scissors,
    accent: "oklch(0.7 0.16 200)",
    category: "Background",
  },
  {
    id: "bg-replace",
    name: "AI Background Replace",
    tagline: "Swap any scene",
    description: "Replace the background with a new AI-generated scene of your choice.",
    icon: Replace,
    accent: "oklch(0.68 0.19 265)",
    category: "Background",
  },
  {
    id: "ghibli",
    name: "Ghibli Style",
    tagline: "Dreamy animation look",
    description: "Transform your photo into a soft, painterly Studio-Ghibli inspired scene.",
    icon: Sparkles,
    accent: "oklch(0.75 0.15 145)",
    category: "Style",
  },
  {
    id: "cinematic",
    name: "Cinematic Style",
    tagline: "Film-grade color grade",
    description: "Apply moody cinematic color grading and lighting to any image.",
    icon: Clapperboard,
    accent: "oklch(0.62 0.2 30)",
    category: "Style",
  },
  {
    id: "wedding",
    name: "Wedding Background",
    tagline: "Elegant venues",
    description: "Place your portrait in a luxurious wedding setting in one tap.",
    icon: Heart,
    accent: "oklch(0.72 0.15 350)",
    category: "Background",
  },
  {
    id: "heaven",
    name: "Heaven Background",
    tagline: "Ethereal skies",
    description: "Surround your subject with soft clouds and heavenly light.",
    icon: Sun,
    accent: "oklch(0.8 0.13 90)",
    category: "Background",
  },
  {
    id: "passport",
    name: "Passport Photo",
    tagline: "Compliant ID photos",
    description: "Generate a perfectly cropped, regulation passport photo automatically.",
    icon: IdCard,
    accent: "oklch(0.66 0.16 250)",
    category: "Utility",
  },
  {
    id: "enhance",
    name: "AI Enhance HD",
    tagline: "Upscale to 4K",
    description: "Boost resolution, sharpness, and detail up to 4K with AI upscaling.",
    icon: Wand2,
    accent: "oklch(0.7 0.18 300)",
    category: "Enhance",
  },
  {
    id: "face-restore",
    name: "Face Restore",
    tagline: "Fix old & blurry faces",
    description: "Restore facial detail in old, damaged, or low-resolution photos.",
    icon: ScanFace,
    accent: "oklch(0.7 0.15 180)",
    category: "Enhance",
  },
  {
    id: "remove-objects",
    name: "Remove Objects",
    tagline: "Erase the unwanted",
    description: "Brush over any object or person and let AI erase it seamlessly.",
    icon: Eraser,
    accent: "oklch(0.65 0.19 15)",
    category: "Utility",
  },
]

export function getTool(id: string) {
  return tools.find((t) => t.id === id)
}

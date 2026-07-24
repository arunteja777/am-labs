import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { ThemeProvider, ThemeScript } from "@/components/theme-provider"
import "./globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "AM Labs — Premium AI Image Editing",
  description:
    "AM Labs is a premium AI photo studio. Remove backgrounds, restore faces, enhance to HD, and reimagine your images with cinematic, Ghibli, wedding and heaven styles.",
  keywords: [
    "AI image editing",
    "background remover",
    "AI photo enhancer",
    "face restore",
    "passport photo",
    "AM Labs",
  ],
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a26" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark bg-background">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <ThemeProvider>
          <ThemeScript />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

"use client"

import { createContext, useContext, useEffect, useState, useCallback } from "react"
import { useServerInsertedHTML } from "next/navigation"

type Theme = "light" | "dark"

type ThemeContextValue = {
  theme: Theme
  setTheme: (t: Theme) => void
  toggleTheme: () => void
  mounted: boolean
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const stored = (localStorage.getItem("am-theme") as Theme | null) ?? null
    const initial: Theme =
      stored ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    setThemeState(initial)
    setMounted(true)
  }, [])

  const applyTheme = useCallback((t: Theme) => {
    const root = document.documentElement
    root.classList.toggle("dark", t === "dark")
    root.style.colorScheme = t
    localStorage.setItem("am-theme", t)
  }, [])

  useEffect(() => {
    if (mounted) applyTheme(theme)
  }, [theme, mounted, applyTheme])

  const setTheme = useCallback((t: Theme) => setThemeState(t), [])
  const toggleTheme = useCallback(
    () => setThemeState((prev) => (prev === "dark" ? "light" : "dark")),
    [],
  )

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, mounted }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider")
  return ctx
}

/** Blocking script string to prevent theme flash. */
const themeScript = `
(function() {
  try {
    var t = localStorage.getItem('am-theme');
    if (!t) t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    var r = document.documentElement;
    if (t === 'dark') r.classList.add('dark'); else r.classList.remove('dark');
    r.style.colorScheme = t;
  } catch (e) {}
})();
`

/**
 * Injects the no-flash theme script into the SSR stream via
 * useServerInsertedHTML so no <script> element is rendered in the
 * client React tree (avoids React 19's script-in-component error).
 */
export function ThemeScript() {
  useServerInsertedHTML(() => (
    <script dangerouslySetInnerHTML={{ __html: themeScript }} />
  ))
  return null
}

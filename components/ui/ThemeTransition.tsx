"use client"

import { createContext, useContext, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "next-themes"

const ThemeTransitionContext = createContext<{ toggleTheme: () => void } | null>(null)

export function useThemeTransition() {
  const ctx = useContext(ThemeTransitionContext)
  if (!ctx) throw new Error("useThemeTransition must be used within provider")
  return ctx
}

export function ThemeTransitionProvider({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme()
  const [visible, setVisible] = useState(false)
  const timeoutRef = useRef<number | null>(null)

  const toggleTheme = () => {
    if (!theme || visible) return

    setVisible(true)

    // switch theme MID animation
    window.setTimeout(() => {
      setTheme(theme === "dark" ? "light" : "dark")
    }, 360)

    // hide overlay BEFORE animation feels "stuck"
    timeoutRef.current = window.setTimeout(() => {
      setVisible(false)
    }, 420)
  }

  return (
    <ThemeTransitionContext.Provider value={{ toggleTheme }}>
      {children}

      <AnimatePresence>
        {visible && (
          <motion.div
            className="fixed inset-0 pointer-events-none z-9999"
            initial={{ scaleX: 0, scaleY: 0}}
            animate={{ scaleX: 10, scaleY: 10 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.4, 0, 0.2, 1],
            }}
            style={{
              originX: 0, // left → right
              originY: 0, // top → bottom
              backgroundColor:
                theme === "dark" ? "#ffffff" : "#020617",
              rotate: "45deg",
              translate: "0 -500px",
            }}
          />
        )}
      </AnimatePresence>
    </ThemeTransitionContext.Provider>
  )
}

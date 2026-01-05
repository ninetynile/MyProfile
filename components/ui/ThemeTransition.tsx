"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "next-themes"
import { useState, useEffect } from "react"

export function ThemeTransition() {
  const { resolvedTheme } = useTheme()
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (!resolvedTheme) return
    setShow(true)

    const t = setTimeout(() => setShow(false), 600)
    return () => clearTimeout(t)
  }, [resolvedTheme])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 pointer-events-none"
          initial={{
            clipPath: "circle(0% at 0% 0%)",
          }}
          animate={{
            clipPath: "circle(150% at 100% 100%)",
          }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.9,
            ease: "easeInOut",
          }}
          style={{
            backgroundColor:
              resolvedTheme === "dark" ? "#1f2937" : "#ffffff",
          }}
        />
      )}
    </AnimatePresence>
  )
}

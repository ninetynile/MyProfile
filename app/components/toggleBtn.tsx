"use client"

import { LuSun, LuMoon } from "react-icons/lu"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export default function ToggleBtn() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const toggleColorMode = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <button onClick={toggleColorMode}>
      {resolvedTheme === "dark" ? (
        <LuMoon size={24} className="cursor-pointer"/>
      ) : (
        <LuSun size={24} className="cursor-pointer"/>
      )}
    </button>
  )
}
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, useMotionValue, useTransform } from "framer-motion"
import { useRef } from "react"
import { LuHouse, LuBook, LuCoins, LuSun, LuMoon } from "react-icons/lu"
import ToggleBtn from "./toggleBtn"

const items = [
  { href: "/", icon: LuHouse, label: "Home" },
  { href: "/Project", icon: LuBook, label: "Project" },
  { href: "/StockExchangeTest", icon: LuCoins, label: "Stock Exchange" },
  { type: "theme", icon: LuSun, label: "Theme" },
]

export default function DockNavbar() {
  const mouseX = useMotionValue(Infinity)
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="
          flex items-end gap-1
          backdrop-blur-xl bg-white/15
          rounded-full shadow-xl
          p-3
        "
      >
        {items.map((item, i) => (
          <DockItem
            key={i}
            item={item}
            mouseX={mouseX}
            active={pathname === item.href}
          />
        ))}
      </motion.div>
    </nav>
  )
}

/* ---------------------------------- */

function DockItem({ item, mouseX, active }: any) {
  const ref = useRef<HTMLDivElement>(null)

  const distance = useTransform(mouseX, (x: number) => {
    const bounds = ref.current?.getBoundingClientRect()
    if (!bounds) return Infinity
    return x - (bounds.left + bounds.width / 2)
  })

  const baseSize = 48

  const size = useTransform(distance, [-80, 0, 80], [48, 80, 48])
  const y = useTransform(size, (v) => -(v - baseSize) / 2)
  const padding = useTransform(distance, [-80, 0, 80], [10, 25, 10])

  const labelOpacity = useTransform(distance, [-40, 0, 40], [0, 1, 0])
  const labelY = useTransform(distance, [-40, 0, 40], [8, 0, 8])

  return (
    <motion.div
      ref={ref}
      style={{ width: size, y }}
      className="relative flex items-center justify-center h-[5dvh]"
    >
      {/* Label */}
      <motion.div
        style={{ opacity: labelOpacity, y: labelY }}
        className="
          absolute -top-12
          px-3 py-1 text-xs font-medium
          rounded-md bg-black/80 text-white
          whitespace-nowrap pointer-events-none
          backdrop-blur-md
        "
      >
        {item.label}
      </motion.div>

      {/* Theme toggle */}
      {item.type === "theme" ? (
        <motion.div
          style={{ padding }}
          className="
            rounded-full
            flex items-center justify-center
            bg-zinc-700 text-white
            cursor-pointer
          "
        >
          <ToggleBtn/>
        </motion.div>
      ) : (
        <Link href={item.href}>
          <motion.div
            style={{ padding }}
            className={`
              rounded-full
              flex items-center justify-center
              transition-colors
              ${active ? "bg-white text-black" : "bg-zinc-700 text-white"}
            `}
          >
            <item.icon size={24} />
          </motion.div>
        </Link>
      )}
    </motion.div>
  )
}

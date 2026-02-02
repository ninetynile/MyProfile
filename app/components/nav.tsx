"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { Box, Flex, Text } from "@chakra-ui/react";
import { useTheme } from "next-themes";
import {
  LuHouse,
  LuBook,
  LuCoins,
  LuSun,
  LuMoon,
  LuCircle,
  LuAlignJustify,
  LuX
} from "react-icons/lu";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme, resolvedTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const linkClass = (href: string) =>
  clsx(
    "relative pb-1 transition-colors duration-200",
    // underline base
    "after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-white",
    "after:origin-left after:scale-x-0 after:transition-transform after:duration-300 after:ease-out",
    pathname === href
      ? "text-white after:scale-x-100"
      : "text-slate-300 hover:text-white hover:after:scale-x-100"
  );

  return (
    <nav className={` text-white w-[calc(100dvw-2rem)] fixed mt-4 mx-4 rounded-3xl backdrop-blur-sm z-10 ${resolvedTheme === 'dark' ? 'bg-slate-200/20' : 'bg-black/50'}`}>
      {/* Top bar */}
      <div className="h-14 flex items-center justify-between max-sm:justify-start gap-8 px-4">
        <Link
          href="/TestPage"
          className="
            group
            flex items-center
            h-10
            overflow-hidden
            rounded-full
            bg-white/20
            backdrop-blur-md
            transition-all duration-300 ease-out
            w-10 hover:w-56
          "
        >
          {/* Circle initials */}
          <div
            className="
              flex items-center justify-center
              w-10 h-10
              text-sm font-bold text-white
              shrink-0
              transition-all duration-200
              group-hover:hidden
              group-hover:scale-75
            "
          >
            PS
          </div>

          {/* Full name (hidden → visible on hover) */}
          <span
            className="
              ml-2
              whitespace-nowrap
              text-white
              text-sm font-medium
              opacity-0
              translate-x-2
              transition-all duration-300
              group-hover:opacity-100
              group-hover:translate-x-0
              text-center
              w-full
            "
          >
            PECHDANAI SAEPONG
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex gap-6">
          <Link href="/" className={linkClass("/")}>
            Home
          </Link>
          {/* <Link href="/Project" className={linkClass("/Project")}>
            Project
          </Link> */}
          {/* <Link href="/StockExchangeTest" className={linkClass("/StockExchangeTest")}>
            StockExchangeTest
          </Link> */}
        </div>

        <button onClick={toggleTheme} className="max-sm:ml-auto">
          {resolvedTheme === "dark" ? (
            <LuMoon size={24} className="cursor-pointer" />
          ) : (
            <LuSun size={24} className="cursor-pointer" />
          )}
        </button>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-xl"
          aria-label="Toggle menu"
        >
          <LuAlignJustify />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/20">
          <div className="flex flex-col justify-center items-center gap-4 px-4 py-3">
            <Link
              href="/"
              className={linkClass("/")}
              onClick={() => setOpen(false)}
            >
              Home
            </Link>
            {/* <Link
              href="/Project"
              className={linkClass("/Project")}
              onClick={() => setOpen(false)}
            >
              Project
            </Link> */}
            {/* <Link
              href="/StockExchangeTest"
              className={linkClass("/StockExchangeTest")}
              onClick={() => setOpen(false)}
            >
              StockExchangeTest
            </Link> */}
          </div>
        </div>
      )}
    </nav>
  );
}

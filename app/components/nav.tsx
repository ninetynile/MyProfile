"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-slate-900 text-white w-full absolute t-0">
      {/* Top bar */}
      <div className="h-14 flex items-center justify-between px-4">
        <Link href="/" className="text-lg font-semibold">
          MyApp
        </Link>

        <div className="hidden md:flex gap-6">
          <Link href="/" className="hover:text-slate-300">
            Home
          </Link>
          <Link href="/Test" className="hover:text-slate-300">
            Test
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-xl"
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-slate-700">
          <div className="flex flex-col gap-4 px-4 py-3">
            <Link onClick={() => setOpen(false)} href="/">
              Home
            </Link>
            <Link onClick={() => setOpen(false)} href="/Test">
              Test
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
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
import { useTheme } from "next-themes";
import { Box, HStack } from "@chakra-ui/react";
// import { useThemeTransition } from "@/components/ui/ThemeTransition"

const items = [
	{ href: "/", icon: LuHouse, label: "Home" },
	{ href: "/Project", icon: LuBook, label: "Project" },
	{ href: "/StockExchangeTest", icon: LuCoins, label: "Stock Exchange" },
	{ type: "divider" },
	{ type: "theme", icon: LuSun, label: "Theme" },
];

export default function DockNavbar() {
	const mouseX = useMotionValue(Infinity);
	const pathname = usePathname();
	const [open, setOpen] = useState(false);

	return (
		<nav className="fixed md:bottom-6 md:left-1/2 md:-translate-x-1/2 z-50 max-md:top-2 max-md:right-3">
			<motion.div
				onMouseMove={(e) => mouseX.set(e.clientX)}
				onMouseLeave={() => mouseX.set(Infinity)}
				className="
					hidden md:flex items-end gap-1
					backdrop-blur-xl bg-white/15
					rounded-full shadow-xl
					px-3 pt-5 pb-3
					h-full
				"
			>
				{items.map((item, i) => {
					if (item.type === "divider") {
						return (
							<Box
								key="divider"
								className="w-px h-8.5 mb-2 bg-white/50"
							/>
						);
					}

					return (
						<DockItem
							key={item.href ?? item.type ?? i}
							item={item}
							mouseX={mouseX}
							active={pathname === item.href}
							open={open}
						/>
					);
				})}
			</motion.div>

			<Box
				onClick={() => setOpen(!open)}
				className="md:hidden text-xl p-4 rounded-full bg-black/30"
			>
				{open ? <LuX /> : <LuAlignJustify />}
			</Box>

			{open && (
				<div className="md:hidden flex flex-col items-center gap-4 mt-4">
					{items.map((item, i) => {
						if (item.type === "divider") {
							return 
						}

						return (
							<DockItem
								key={item.href ?? item.type ?? i}
								item={item}
								mouseX={mouseX}
								active={pathname === item.href}
								open={open}
							/>
						);
					})}
				</div>
			)}
		</nav>
	);
}

/* ---------------------------------- */

function DockItem({ item, mouseX, active, open }: any) {
	const ref = useRef<HTMLDivElement>(null);
	const { theme, setTheme, resolvedTheme } = useTheme();

	const toggleTheme = () => {
		setTheme(theme === "dark" ? "light" : "dark");
	};

	const distance = useTransform(mouseX, (x: number) => {
		const bounds = ref.current?.getBoundingClientRect();
		if (!bounds) return Infinity;
		return x - (bounds.left + bounds.width / 2);
	});

	const baseSize = 48;

	/* ---------- SIZE ---------- */
	const rawSize = useTransform(distance, [-120, 0, 120], [48, 84, 48]);
	const size = useSpring(rawSize, {
		stiffness: 300,
		damping: 25,
		mass: 0.4,
	});

	/* ---------- Y FLOAT ---------- */
	const rawY = useTransform(size, (v) => -(v - baseSize) / 2);
	const y = useSpring(rawY, {
		stiffness: 300,
		damping: 30,
	});

	/* ---------- PADDING ---------- */
	const rawPadding = useTransform(distance, [-120, 0, 120], [10, 26, 10]);
	const padding = useSpring(rawPadding, {
		stiffness: 300,
		damping: 25,
	});

	/* ---------- LABEL ---------- */
	const labelOpacity = useSpring(
		useTransform(distance, [-60, 0, 60], [0, 1, 0]),
		{ stiffness: 250, damping: 20 }
	);

	const labelY = useSpring(
		useTransform(distance, [-60, 0, 60], [10, 0, 10]),
		{ stiffness: 250, damping: 20 }
	);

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
					onClick={toggleTheme}
					style={{ padding }}
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.95 }}
					className="
              rounded-full
              flex items-center justify-center
              bg-zinc-700 text-white
              transition-colors duration-300
              cursor-pointer
              mb-2
            "
				>
					<button>
						{resolvedTheme === "dark" ? (
							<LuMoon size={24} className="cursor-pointer" />
						) : (
							<LuSun size={24} className="cursor-pointer" />
						)}
					</button>
				</motion.div>
			) : (
				// </Box>
				<Link
					href={item.href}
					className="flex flex-col items-center gap-1"
				>
					<motion.div
						style={{ padding }}
						layout
						transition={{
							layout: {
								type: "spring",
								stiffness: 400,
								damping: 30,
							},
						}}
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
						className={`
              rounded-full
              flex items-center justify-center
              transition-colors duration-300
              ${active ? "bg-white text-black" : "bg-zinc-700 text-white"}
            `}
					>
						<item.icon size={24} />
					</motion.div>
					{!open && <>{active ? <LuCircle size={4} /> : <Box h={2}></Box>}</>}
				</Link>
			)}
		</motion.div>
	);
}



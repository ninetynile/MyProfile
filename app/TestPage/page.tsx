"use client";

import { Text, Button, Box, ScrollArea, IconButton } from "@chakra-ui/react";
import { TypeAnimation } from "react-type-animation";
import { LuArrowDownToLine, LuArrowUp } from "react-icons/lu";
import { useEffect, useRef, useState } from "react";
import { LuMapPin, LuArrowUpRight } from "react-icons/lu";
import { motion } from "framer-motion";
import axios from "axios";

export default function CursorFollow() {
	const [showTop, setShowTop] = useState(false);

  const fetchedRef = useRef(false)

  useEffect(() => {
    if (fetchedRef.current) return
    fetchedRef.current = true
    getAnimeSeasonsNow()
  }, [])

  const getAnimeSeasonsNow = async () => {
    try {
      const res = await axios.get("https://api.jikan.moe/v4/seasons/now")
      console.log(res.data)
    } catch (error) {
      console.log(error)
    }
  }

	const viewportRef = useRef<HTMLDivElement | null>(null);

	// 🔥 detect scroll
	useEffect(() => {
		const el = viewportRef.current;
		if (!el) return;

		const onScroll = () => {
			setShowTop(el.scrollTop > 300);
		};

		el.addEventListener("scroll", onScroll);
		return () => el.removeEventListener("scroll", onScroll);
	}, []);

	const scrollToTop = () => {
		viewportRef.current?.scrollTo({
			top: 0,
			behavior: "smooth",
		});
	};

	return (
		<ScrollArea.Root height="100dvh" max-w="100%">
			<ScrollArea.Viewport ref={viewportRef}>
				<ScrollArea.Content>
					<Box className="min-h-dvh w-full flex flex-col items-center justify-center overflow-hidden">
						<main className="flex flex-col items-center justify-center w-full gap-10 min-h-[90dvh]">
							
						</main>
					</Box>
				</ScrollArea.Content>
			</ScrollArea.Viewport>

			{/* 🔝 Scroll to top button */}
			<motion.div
				initial={{ opacity: 0, scale: 0.8 }}
				animate={{
					opacity: showTop ? 1 : 0,
					scale: showTop ? 1 : 0.8,
				}}
				transition={{ duration: 0.3 }}
				style={{
					position: "absolute",
					right: 24,
					bottom: 24,
					pointerEvents: showTop ? "auto" : "none",
				}}
			>
				<IconButton
					aria-label="Scroll to top"
					colorScheme="teal"
					size="lg"
					borderRadius="full"
					onClick={scrollToTop}
					boxShadow="lg"
				>
					<LuArrowUp />
				</IconButton>
			</motion.div>
		</ScrollArea.Root>
	);
}

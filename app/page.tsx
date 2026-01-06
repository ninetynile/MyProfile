"use client";

import { Text, Button, Box, ScrollArea, IconButton } from "@chakra-ui/react";
import { TypeAnimation } from "react-type-animation";
import { LuArrowDownToLine, LuArrowUp } from "react-icons/lu";
import { useEffect, useRef, useState } from "react";
import { LuMapPin, LuArrowUpRight } from "react-icons/lu";
import { motion } from "framer-motion";
import GlassDrawer from "./components/home/glassDrawer";
import Experience from "./components/home/experience";

export default function Home() {
	const [open, setOpen] = useState(false);
	const [showTop, setShowTop] = useState(false);

	const viewportRef = useRef<HTMLDivElement | null>(null);
	const MotionButton = motion.create(Button);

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
							<Text fontSize="2xl" className="select-none">
								Hello, I'm
							</Text>

							<Box className="flex flex-col justify-center items-center gap-2">
								<Text className="text-[80px] max-sm:text-[34px] select-none">
									PECHDANAI SAEPONG
								</Text>
								<Box className="flex flex-row items-center text-[20px]">
									<LuMapPin size={24} />
									&nbsp;Bangkok, Thailand
								</Box>
							</Box>

							<TypeAnimation
								sequence={[
									"Full Stack Developer",
									1000,
									"",
									1000,
								]}
								speed={30}
								repeat={Infinity}
								className="text-[40px] max-sm:text-[20px]"
							/>

							<Box className="flex gap-2 max-sm:flex-col max-w:[30dvw]">
								<motion.div
									style={{ willChange: "transform, opacity" }}
									initial={{ x: -80, opacity: 0 }}
									whileInView={{ x: 0, opacity: 1 }}
									viewport={{
										once: false,
										amount: 0.3,
									}}
									transition={{
										duration: 0.6,
										ease: "easeOut",
									}}
								>
									<Button
										colorScheme="teal"
										size="lg"
										onClick={() =>
											window.open(
												"https://simple-node-livid.vercel.app/api/download/resume",
												"_blank"
											)
										}
									>
										Download Resume <LuArrowDownToLine />
									</Button>
								</motion.div>

								<motion.div
									style={{ willChange: "transform, opacity" }}
									initial={{ x: 80, opacity: 0 }}
									whileInView={{ x: 0, opacity: 1 }}
									viewport={{
										once: false,
										amount: 0.3,
									}}
									transition={{
										duration: 0.6,
										ease: "easeOut",
									}}
								>
									<Button
										colorScheme="teal"
										variant="outline"
										size="lg"
										onClick={() => setOpen(true)}
										width="full"
									>
										Contact Me <LuArrowUpRight />
									</Button>
								</motion.div>

								<GlassDrawer open={open} setOpen={setOpen} />
							</Box>
						</main>

						<Experience />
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

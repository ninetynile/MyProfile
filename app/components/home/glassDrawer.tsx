"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { LuX, LuMail, LuPhone } from "react-icons/lu";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Text, Box } from "@chakra-ui/react";
import { Clipboard, IconButton } from "@chakra-ui/react";
import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";

type GlassDrawerProps = {
	open: boolean;
	setOpen: (open: boolean) => void;
};

export default function GlassDrawer({ open, setOpen }: GlassDrawerProps) {
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	useEffect(() => {
		if (!open) return;

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				setOpen(false);
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [open, setOpen]);

	if (!mounted) return null;

	return createPortal(
		<AnimatePresence>
			{open && (
				<>
					{/* Backdrop */}
					<motion.div
						key="backdrop"
						className="fixed inset-0 z-[998] bg-black/40 backdrop-blur-sm"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.25 }}
						onClick={() => setOpen(false)}
					/>

					{/* Drawer */}
					<motion.div
						key="drawer"
						className="fixed inset-0 z-[999]"
						initial={{ y: "-100%" }}
						animate={{ y: 0 }}
						exit={{ y: "-100%" }}
						transition={{ duration: 0.35, ease: "easeInOut" }}
					>
						<div className="h-full w-full bg-black/10 backdrop-blur-sm shadow-2xl flex flex-col justify-center">
							{/* Header */}
							<div className="fixed top-0 right-0 p-4">
								<Button
									onClick={() => setOpen(false)}
									variant="ghost"
									size="2xl"
								>
									<LuX size={44} />
								</Button>
							</div>

							{/* Content */}
							<div className="flex w-full flex-col justify-center items-center gap-10">
								<Box className="flex flex-col gap-5 max-sm:gap-3 min-w-1/3 max-sm:min-w-9/10">
									<Box className="flex flex-row gap-2 items-center text-[44px] max-sm:text-[28px]">Email <LuMail /></Box>
									<Box
										className="flex flex-row gap-2 text-[32px] max-sm:text-[20px]"
									>
										Pechdanai.sp@gmail.com
										<Clipboard.Root value="pechdanai.sp@gmail.com">
											<Clipboard.Trigger asChild>
												<IconButton
													variant="surface"
													size="md"
												>
													<Clipboard.Indicator />
												</IconButton>
											</Clipboard.Trigger>
										</Clipboard.Root>
									</Box>
								</Box>

                <Box className="flex flex-col gap-5 max-sm:gap-3 min-w-1/3 max-sm:min-w-9/10">
									<Box className="flex flex-row gap-2 items-center text-[44px] max-sm:text-[28px]">Phone<LuPhone /></Box>
									<Box
										className="flex flex-row gap-2 text-[32px] max-sm:text-[20px]"
									>
										+66 096-161-3959
										<Clipboard.Root value="0961613959">
											<Clipboard.Trigger asChild>
												<IconButton
													variant="surface"
													size="md"
												>
													<Clipboard.Indicator />
												</IconButton>
											</Clipboard.Trigger>
										</Clipboard.Root>
									</Box>
								</Box>

								<Box className="flex flex-col gap-5 max-sm:gap-3 min-w-1/3 max-sm:min-w-9/10">
									<Box className="flex flex-row gap-2 items-center text-[44px] max-sm:text-[28px]">LinkedIn <FaLinkedin /></Box>
									<Box
										className="flex flex-row gap-2 text-[32px] max-sm:text-[20px]"
									>
										<Link href="https://www.linkedin.com/in/pechdanai-saepong/" className="border-b">Pechdanai LinkedIn</Link>
									</Box>
								</Box>
							</div>
						</div>
					</motion.div>
				</>
			)}
		</AnimatePresence>,
		document.body
	);
}

"use client";

import { Box, Timeline, Text, VStack, HStack } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes"
import Image from "next/image"
import ComputerImg from "../../../public/computer-station-removebg-preview.png"
const NAVBAR_HEIGHT = 80;

export default function experience() {
	const { theme, setTheme, resolvedTheme } = useTheme()
	const containerVariants = {
		hidden: {},
		show: {
			transition: {
				staggerChildren: 0.2,
			},
		},
	};

	const itemVariants: any = {
		hidden: {
			x: -60,
			opacity: 0,
		},
		show: {
			x: 0,
			opacity: 1,
			transition: {
				duration: 0.5,
				ease: "easeOut",
			},
		},
	};

	return (
		<motion.div
			initial={{ y: 80, opacity: 0 }}
			whileInView={{ y: 0, opacity: 1 }}
			viewport={{
				once: false,
				margin: `-${NAVBAR_HEIGHT}px 0px 0px 0px`,
				amount: 0.3,
			}}
			transition={{ duration: 0.6, ease: "easeOut" }}
			className={`
				h-dvh max-w-full w-full
				flex flex-row max-sm:flex-col
				items-center justify-evenly
				py-25 px-20  max-sm:px-10
				
				${resolvedTheme !== "dark" ? "bg-gray-300 text-black" : "bg-black text-white"}
				
				transition-colors duration-300
			`}
		>
			<Box className="flex flex-col items-start justify-start">
				{/* EXPERIENCE */}
				<motion.div
					variants={containerVariants}
					initial="hidden"
					whileInView="show"
					viewport={{ once: false, amount: 0.4 }}
				>
					<Text fontSize={["32px", "36px", "44px"]} fontWeight={500}>
						Experience
					</Text>

					<Timeline.Root>
						{[
							{
								title: "Bangkok Bank (BBL)",
								desc: "Software Developer",
								period: "May 2026 - Present"
							},
							{
								title: "Sony Device Technology",
								desc: "Full Stack Developer",
								period: "Oct 2024 - Apr 2026 (1 Year 6 Months)"
							},
							{
								title: "Fling Co, Ltd.",
								desc: "Software Developer - Intern",
								period: "June 2023 - Aug 2023 (3 Months)"
							},
						].map((item, i) => (
							<motion.div
								key={i}
								variants={itemVariants}
								className="mb-5"
							>
								<Timeline.Item paddingTop={5}>
									<Timeline.Connector>
										<Timeline.Separator />
										<Timeline.Indicator />
									</Timeline.Connector>
									<Timeline.Content>
										<Timeline.Title>
											<Text
												fontSize={20}
												fontWeight={500}
											>
												{item.title}
											</Text>
										</Timeline.Title>
										<Text fontSize={14} fontWeight={400}>{item.period}</Text>
										<Timeline.Description paddingTop={5}>
											<Text
												fontSize={20}
												fontWeight={400}
											>
												{item.desc}
											</Text>
										</Timeline.Description>
									</Timeline.Content>
								</Timeline.Item>
							</motion.div>
						))}
					</Timeline.Root>
				</motion.div>

				{/* EDUCATION */}
				<motion.div
					variants={containerVariants}
					initial="hidden"
					whileInView="show"
					viewport={{ once: false, amount: 0.4 }}
					className="mt-10"
				>
					<Text fontSize={44} fontWeight={500}>
						Education
					</Text>

					<Timeline.Root>
						<motion.div variants={itemVariants}>
							<Timeline.Item paddingTop={5}>
								<Timeline.Connector>
									<Timeline.Separator />
									<Timeline.Indicator />
								</Timeline.Connector>
								<Timeline.Content>
									<Timeline.Title>
										<Text fontSize={20} fontWeight={500}>
											King Mongkut University of Technology Thonburi – Bachelor Degree
										</Text>
									</Timeline.Title>
									<Text fontSize={14} fontWeight={400}>2020 - 2024</Text>
									<Timeline.Description paddingTop={5}>
										<Text fontSize={20} fontWeight={400}>
											Computer Engineering – International
											Program – 3.28
										</Text>
									</Timeline.Description>
								</Timeline.Content>
							</Timeline.Item>
						</motion.div>
					</Timeline.Root>
				</motion.div>
			</Box>
			{(<>
				<motion.div 
					initial={{ x: 300, opacity: 0 }} // 🔥 start from right
					whileInView={{ x: 0, opacity: 1 }}
					viewport={{
						once: false,
						margin: `-${NAVBAR_HEIGHT}px 0px 0px 0px`,
						amount: 0.4,
					}}
					transition={{
						duration: 0.7,
						ease: "easeOut",
					}}
					className="flex items-center justify-center w-full md:w-[30dvw]"
					style={{ flexShrink: 0 }}
				>
					<Box
						position="relative"
						w="100%"
						h={{ base: "220px", sm: "260px", md: "100%" }} 
						overflow="hidden"
						borderRadius="lg"
					>
						<Image
							src={ComputerImg}
							alt="Profile"
							className="w-full h-full object-contain"
						/>
					</Box>
				</motion.div>
			</>)}
		</motion.div>
	);
}

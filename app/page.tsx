"use client";

import {
	Text,
	Heading,
	Button,
	ButtonGroup,
	CloseButton,
	Drawer,
	Portal,
	Box
} from "@chakra-ui/react";
import { TypeAnimation } from "react-type-animation";
import { LuArrowDownToLine } from "react-icons/lu";
import { useState } from "react";
import GlassDrawer from "./components/home/glassDrawer";
import { LuMapPin } from "react-icons/lu";
import { LuArrowUpRight } from "react-icons/lu";

export default function Home() {
	const [open, setOpen] = useState(false);

	return (
		<div className="min-h-dvh w-full pt-24 flex items-center justify-center">
			<main className="flex flex-col items-center justify-center w-full gap-10 text-white">
				<Text fontSize="2xl">Hello, I'm</Text>

				<Box className="flex flex-col justify-center items-center gap-2">
					<Text className="text-[50px] max-sm:text-[34px]">PECHDANAI SAEPONG</Text>
					<Box className="flex flex-row justify-center items-center text-[20px] max-sm:text-[16px]"><LuMapPin size={24}/>&nbsp;Bangkok, Thailand</Box>
				</Box>

				<TypeAnimation
					sequence={["Full Stack Developer", 1000, "", 1000]}
					speed={30}
					wrapper="span"
  					className="inline-block text-[40px] max-sm:text-[24px]"
					repeat={Infinity}
				/>

				{/* Download Resume Button */}
				<Box className="flex flex-row max-sm:flex-col gap-2">
					<Button
						colorScheme="teal"
						size="lg"
						onClick={() => {
							window.open(
								"https://simple-node-livid.vercel.app/api/download/resume",
								"_blank"
							);
						}}
					>
						Download Resume <LuArrowDownToLine />
					</Button>
					<Button variant="outline" size="lg" onClick={() => setOpen(true)} className="flex flex-row gap-2 items-center">
						Contact Me <LuArrowUpRight />
					</Button>
					<GlassDrawer open={open} setOpen={setOpen} />
				</Box>
			</main>
		</div>
	);
}

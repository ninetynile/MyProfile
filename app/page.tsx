"use client";

import {
	Text,
	Heading,
	Button,
	ButtonGroup,
	CloseButton,
	Drawer,
	Portal,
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
		<div className="min-h-dvh w-full pt-24 bg-zinc-900 flex items-center justify-center">
			<main className="flex flex-col items-center justify-center w-full gap-10 text-white">
				<Text fontSize="2xl">Hello, I'm</Text>

				<Text fontSize="6xl" className="flex flex-col justify-center items-center">
					PECHDANAI SAEPONG
					<Text className="flex flex-row justify-center items-center text-xl"><LuMapPin size={24}/>&nbsp;Bangkok, Thailand</Text>
				</Text>

				<TypeAnimation
					sequence={["Full Stack Developer", 1000, "", 1000]}
					wrapper="span"
					speed={30}
					style={{ fontSize: "2em", display: "inline-block" }}
					repeat={Infinity}
				/>

				{/* Download Resume Button */}
				<ButtonGroup>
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
					<Button size="lg" onClick={() => setOpen(true)} className="flex flex-row gap-2 items-center">
						Contact Me <LuArrowUpRight />
					</Button>
					<GlassDrawer open={open} setOpen={setOpen} />
				</ButtonGroup>
			</main>
		</div>
	);
}

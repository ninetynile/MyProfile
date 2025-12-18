"use client";
import { LuMinus, LuPlus } from "react-icons/lu";
import {
	ButtonGroup,
	Button,
	Input,
	NumberInput,
	IconButton,
	HStack,
	VStack,
	Text,
	Show,
	Heading,
	DataList,
} from "@chakra-ui/react";
import { motion, AnimatePresence } from "framer-motion";
import { useHiraganaTestUtil } from "./TestUtil";

export default function HiraganaTestPage() {
	const MotionBox = motion.div;
	const {
		index,
		count,
		started,
		currentChar,
		input,
		score,
		restart,
		submitAnswer,
		setInput,
		mode,
		setCount,
		selectMode,
		startTest,
		wrongAnswers,
	} = useHiraganaTestUtil();

	return (
		<div className="min-h-dvh max-h-dvh flex justify-center items-center flex-col gap-3 bg-zinc-900">
			{/* Main Content */}
			<Show when={index < count && started}>
				<form
					onSubmit={submitAnswer}
					className="flex justify-center items-center flex-col gap-3"
				>
					<AnimatePresence mode="wait">
						{currentChar && (
							<MotionBox
								key={index} // 🔥 required
								initial={{ opacity: 0, x: 60 }}
								animate={{ opacity: 1, x: 0 }}
								exit={{ opacity: 0, x: -60 }}
								transition={{ duration: 0.25, ease: "easeOut" }}
							>
								<Heading
									background="white"
									textStyle="5xl"
									border="1px solid white"
									rounded="md"
									padding="1rem"
									color="black"
								>
									{currentChar.char}
								</Heading>
							</MotionBox>
						)}
					</AnimatePresence>
					<Input
						type="text"
						value={input}
						onChange={(e) => setInput(e.target.value)}
						textAlign="center"
						variant="flushed"
						fontSize="20px"
					/>
					<ButtonGroup>
						<Button type="submit">
							{index + 1 === count ? "Finish" : "Next"}
						</Button>
						<Button type="button" onClick={restart}>
							Restart
						</Button>
					</ButtonGroup>
					<Text className="mt-2">
						{index + 1}/{count}
					</Text>
				</form>
			</Show>

			{/* Summary */}
			<Show when={index === count}>
				<VStack gap="4">
					<h3>Summary</h3>
					<p>Correct: {score}</p>
					<p>Accuracy: {((score / count) * 100).toFixed(2)}%</p>
					<Button onClick={restart}>Restart</Button>
					<DataList.Root orientation="horizontal">
						{wrongAnswers.map((item) => (
							<DataList.Item key={item.char}>
								<DataList.ItemLabel>
									{item.char}
								</DataList.ItemLabel>
								<DataList.ItemValue>
									{item.correct}
								</DataList.ItemValue>
							</DataList.Item>
						))}
					</DataList.Root>
				</VStack>
			</Show>

			{/* Home */}
			<Show when={!started && mode === ""}>
				<VStack gap="4" className="w-3/5">
					<Heading textStyle="2xl">Select Mode</Heading>
					<Button onClick={() => selectMode("custom")} width="100%">
						<Text textStyle="xl">Custom Characters</Text>
					</Button>
					<Button
						width="100%"
						colorPalette="green"
						onClick={() => {
							selectMode("all");
							startTest();
						}}
					>
						<Text textStyle="xl">All Characters</Text>
					</Button>
				</VStack>
			</Show>

			{/* Custom Round */}
			<Show when={!started && mode === "custom"}>
				<div className="flex flex-col gap-3 w-auto">
					<NumberInput.Root
						value={count.toString()}
						onValueChange={(e) => setCount(Number(e.value))}
						spinOnPress
						min={1}
						max={46}
						unstyled
						className="flex justify-center items-center"
					>
						<HStack gap="2">
							<NumberInput.DecrementTrigger asChild>
								<IconButton variant="outline" size="xl">
									<LuMinus />
								</IconButton>
							</NumberInput.DecrementTrigger>

							<NumberInput.ValueText
								textAlign="center"
								fontSize="24px"
								minW="3ch"
							/>

							<NumberInput.IncrementTrigger asChild>
								<IconButton variant="outline" size="xl">
									<LuPlus />
								</IconButton>
							</NumberInput.IncrementTrigger>
						</HStack>
					</NumberInput.Root>
					<Button
						onClick={startTest}
						className="w-full"
						size="xl"
						boxShadow="0px 5px 0px 0px rgba(255, 255, 255, 0.39)"
						transition="all 0.15s ease-out"
					>
						Start
					</Button>
				</div>
			</Show>
		</div>
	);
}

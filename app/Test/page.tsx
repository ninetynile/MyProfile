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
} from "@chakra-ui/react";

import { useHiraganaTestUtil } from "./TestUtil";

export default function HiraganaTestPage() {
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
	} = useHiraganaTestUtil();

	return (
		<div className="min-h-screen flex justify-center items-center flex-col gap-3">
			{index < count && started && (
				<>
					{currentChar && <Text textStyle="3xl">{currentChar.char}</Text>}
					<div className="w-2/5">
						<Input
							type="text"
							value={input}
							onChange={(e) => setInput(e.target.value)}
							textAlign="center"
							variant="flushed"
						/>
					</div>
					<ButtonGroup>
						<Button onClick={submitAnswer}>
							{index < count ? "Next" : "Submit"}
						</Button>
						<Button onClick={restart}>Restart</Button>
					</ButtonGroup>
				</>
			)}
			{index === count && (
				<VStack gap="4">
					<h3>Summary</h3>
					<p>Correct: {score}</p>
					<p>Accuracy: {((score / count) * 100).toFixed(2)}%</p>
					<Button onClick={restart}>Restart</Button>
				</VStack>
			)}
			{!started && mode === "" && (
				<ButtonGroup>
					<Button onClick={() => selectMode("custom")}>Custom</Button>
					<Button
						colorPalette="green"
						onClick={() => {
							selectMode("all");
							startTest();
						}}
					>
						All Characters
					</Button>
				</ButtonGroup>
			)}
			{!started && mode === "custom" && (
				<div className="flex flex-col gap-3 w-1/4">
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
								fontSize="xl"
								minW="3ch"
							/>

							<NumberInput.IncrementTrigger asChild>
								<IconButton variant="outline" size="xl">
									<LuPlus />
								</IconButton>
							</NumberInput.IncrementTrigger>
						</HStack>
					</NumberInput.Root>
					<Button onClick={startTest} className="w-full">
						Start
					</Button>
				</div>
			)}
		</div>
	);
}

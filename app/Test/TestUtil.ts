import { use, useEffect, useState } from "react";
import axios from "axios";

// const HIRAGANA: { char: string; romaji: string }[] = [
// 	// A-row
// 	{ char: "あ", romaji: "a" },
// 	{ char: "い", romaji: "i" },
// 	{ char: "う", romaji: "u" },
// 	{ char: "え", romaji: "e" },
// 	{ char: "お", romaji: "o" },

// 	// KA-row
// 	{ char: "か", romaji: "ka" },
// 	{ char: "き", romaji: "ki" },
// 	{ char: "く", romaji: "ku" },
// 	{ char: "け", romaji: "ke" },
// 	{ char: "こ", romaji: "ko" },

// 	// SA-row
// 	{ char: "さ", romaji: "sa" },
// 	{ char: "し", romaji: "shi" },
// 	{ char: "す", romaji: "su" },
// 	{ char: "せ", romaji: "se" },
// 	{ char: "そ", romaji: "so" },

// 	// TA-row
// 	{ char: "た", romaji: "ta" },
// 	{ char: "ち", romaji: "chi" },
// 	{ char: "つ", romaji: "tsu" },
// 	{ char: "て", romaji: "te" },
// 	{ char: "と", romaji: "to" },

// 	// NA-row
// 	{ char: "な", romaji: "na" },
// 	{ char: "に", romaji: "ni" },
// 	{ char: "ぬ", romaji: "nu" },
// 	{ char: "ね", romaji: "ne" },
// 	{ char: "の", romaji: "no" },

// 	// HA-row
// 	{ char: "は", romaji: "ha" },
// 	{ char: "ひ", romaji: "hi" },
// 	{ char: "ふ", romaji: "fu" },
// 	{ char: "へ", romaji: "he" },
// 	{ char: "ほ", romaji: "ho" },

// 	// MA-row
// 	{ char: "ま", romaji: "ma" },
// 	{ char: "み", romaji: "mi" },
// 	{ char: "む", romaji: "mu" },
// 	{ char: "め", romaji: "me" },
// 	{ char: "も", romaji: "mo" },

// 	// YA-row
// 	{ char: "や", romaji: "ya" },
// 	{ char: "ゆ", romaji: "yu" },
// 	{ char: "よ", romaji: "yo" },

// 	// RA-row
// 	{ char: "ら", romaji: "ra" },
// 	{ char: "り", romaji: "ri" },
// 	{ char: "る", romaji: "ru" },
// 	{ char: "れ", romaji: "re" },
// 	{ char: "ろ", romaji: "ro" },

// 	// WA-row
// 	{ char: "わ", romaji: "wa" },
// 	{ char: "を", romaji: "wo" },

// 	// N
// 	{ char: "ん", romaji: "n" },
// ];

interface Answer {
	char: string;
	correct: string;
	input: string;
}

export function useHiraganaTestUtil() {
	const [count, setCount] = useState<number>(5); //round
	const [index, setIndex] = useState<number>(0); //store an current index
	const [started, setStarted] = useState(false);
	const [input, setInput] = useState(""); //store an answer
	const [answers, setAnswers] = useState<Answer[]>([]); //store
	const [mode, setMode] = useState(""); //store mode
	const [shuffled, setShuffled] = useState<typeof HIRAGANA>([]);
	const [HIRAGANA, setHIRAGANA] = useState<{ char: string; romaji: string }[]>([]);

	const [hasMounted, setHasMounted] = useState(false)

	const getHiragana = async () => {
		try {
			axios.get("https://simple-node-livid.vercel.app/hiragana")
			.then((res) => {
				setHIRAGANA(res.data)
			})
		} catch (error) {
			console.log(error)
		}
	}

	useEffect(() => {
		getHiragana()
	}, [])

	function shuffle<T>(array: T[]): T[] {
		const copy = [...array];
		for (let i = copy.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[copy[i], copy[j]] = [copy[j], copy[i]];
		}
		return copy;
	}

	//submit an answer
	const submitAnswer = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault(); // ⛔ stop page reload

		if (!currentChar) return;

		setAnswers((prev) => [
			...prev,
			{
				char: currentChar?.char,
				correct: currentChar?.romaji,
				input,
			},
		]);

		setInput("");
		setIndex((prev) => prev + 1);
	};

	const score: number = answers.filter(
		(answer) => answer.correct.toLowerCase() === answer.input.toLowerCase(),
	).length;

	const startTest = () => {
		const list =
			mode === "all" ? shuffle(HIRAGANA) : shuffle(HIRAGANA).slice(0, count);

		setShuffled(list);
		setIndex(0);
		setAnswers([]);
		setInput("");
		setStarted(true);
	};

	const selectMode = (selected: "custom" | "all") => {
		setMode(selected);

		if (selected === "custom") {
			setCount(5);
			setStarted(false);
		}

		if (selected === "all") {
			setCount(HIRAGANA.length);
			setStarted(true);
		}
	};

	const restart = () => {
		setIndex(0);
		setAnswers([]);
		setInput("");
		setMode("");
		setStarted(false);
	};

	const currentChar = shuffled[index];

	const wrongAnswers: Answer[] = answers.filter(
		(answer) => answer.correct.toLowerCase() !== answer.input.toLowerCase(),
	);

	return {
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
		setMode,
		setCount,
		setStarted,
		selectMode,
		startTest,
		wrongAnswers
	};
}

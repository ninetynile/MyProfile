"use client";

import {
	Text,
	Button,
	Box,
	ScrollArea,
	IconButton,
	Card,
	Image,
	Portal,
	Select,
	createListCollection,
	HStack,
	ListCollection,
} from "@chakra-ui/react";

import { TypeAnimation } from "react-type-animation";
import { LuArrowDownToLine, LuArrowUp } from "react-icons/lu";
import { useEffect, useRef, useState } from "react";
import { LuMapPin, LuArrowUpRight } from "react-icons/lu";
import { motion } from "framer-motion";
import axios from "axios";
import { useTheme } from "next-themes";
import { useMemo } from "react";

type seasonProp = {
	year: number;
	season: string;
};

export function useAnimeUtil() {
	const [showTop, setShowTop] = useState<boolean>(false);
	const [maxPage, setMaxPage] = useState<number>(0);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [animeList, setAnimeList] = useState<any[]>([]);
	const [totalAnime, setTotalAnime] = useState<number>(0);
	const [allSeasonList, setAllSeasonList] = useState<any[]>([]);
	const [currentSeason, setCurrentSeason] = useState<seasonProp>();
	const [selectedYear, setSelectedYear] = useState<string | undefined>();
	const [selectedSeason, setSelectedSeason] = useState<string | undefined>();

	const fetchedRef = useRef(false);

	useEffect(() => {
		if (fetchedRef.current) return;
		fetchedRef.current = true;
		// getAnimeSeasonsNow(1)
		getSeasonList();
	}, []);

	const getAnimeSeasonsNow = async (page: number) => {
		try {
			let res = null;
			if (page > 1) {
				res = await axios.get(
					`https://api.jikan.moe/v4/seasons/now?page=${page}`
				);
			} else {
				res = await axios.get(`https://api.jikan.moe/v4/seasons/now`);
				setMaxPage(res.data.pagination.last_visible_page);
				setTotalAnime(res.data.pagination.items.total);
			}
			setCurrentPage(res.data.pagination.current_page);
			setAnimeList(res.data.data);
			scrollToTop();
		} catch (error) {
			console.log(error);
		}
	};

	const getAnimeBySeason = async (season: seasonProp, page: number) => {
		try {
			const res = await axios.get(
				`https://api.jikan.moe/v4/seasons/${season.year}/${season.season}?page=${page}`
			);
			setMaxPage(res.data.pagination.last_visible_page);
			setTotalAnime(res.data.pagination.items.total);
			setCurrentPage(res.data.pagination.current_page);
			setAnimeList(res.data.data);
			scrollToTop();
		} catch (error) {
			console.log(error);
		}
	};

	const getSeasonList = async () => {
		try {
			const res = await axios.get(`https://api.jikan.moe/v4/seasons`);
			setAllSeasonList(res.data.data);
			const tmp_currentSeason = {
				year: res.data.data[0].year,
				season: res.data.data[0].seasons[0],
			};
			setCurrentSeason(tmp_currentSeason);
			setSelectedYear(tmp_currentSeason.year.toString());
			setSelectedSeason(tmp_currentSeason.season);
			getAnimeBySeason(tmp_currentSeason, 1);
		} catch (error) {
			console.log(error);
		}
	};

	const yearList = createListCollection({
		items: allSeasonList.map((season) => {
			return {
				value: season.year.toString(),
				label: season.year.toString(),
			};
		}),
	});

	const seasonOptions = createListCollection({
		items: [...new Set(allSeasonList.flatMap((item) => item.seasons))].map(
			(season) => ({
				value: season,
				label: season.charAt(0).toUpperCase() + season.slice(1),
			})
		),
	});

	const handleYearChange = (yearValue: string) => {
		const year = Number(yearValue);

		const seasonData = allSeasonList.find((s) => s.year === year);
		if (!seasonData) return;

		const newSeason = {
			year,
			season: seasonData.seasons[0], // default to first season
		};

		setCurrentSeason(newSeason);
		setSelectedYear(year.toString());
		getAnimeBySeason(newSeason, 1);
	};

	const handleSeasonChange = (seasonValue: string) => {
		const newSeason = {
			year: Number(selectedYear),
			season: seasonValue,
		};

		setCurrentSeason(newSeason);
		setSelectedSeason(seasonValue);
		getAnimeBySeason(newSeason, 1);
	};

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

	return {
		showTop,
		setShowTop,
		maxPage,
		setMaxPage,
		currentPage,
		setCurrentPage,
		animeList,
		setAnimeList,
		totalAnime,
		setTotalAnime,
		allSeasonList,
		setAllSeasonList,
		currentSeason,
		setCurrentSeason,
        selectedYear,
    	setSelectedYear,
    	selectedSeason,
    	setSelectedSeason,
		getAnimeSeasonsNow,
		getAnimeBySeason,
		getSeasonList,
		yearList,
		seasonOptions,
		handleYearChange,
		handleSeasonChange,
		viewportRef,
		scrollToTop
	};
}

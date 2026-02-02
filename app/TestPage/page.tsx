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
  ListCollection
} from "@chakra-ui/react";
import { TypeAnimation } from "react-type-animation";
import { LuArrowDownToLine, LuArrowUp } from "react-icons/lu";
import { useEffect, useRef, useState } from "react";
import { LuMapPin, LuArrowUpRight } from "react-icons/lu";
import { motion } from "framer-motion";
import axios from "axios";
import { useTheme } from "next-themes";
import {useMemo} from "react";

type seasonProp = {
    year: number;
    season: string;
}

import {useAnimeUtil} from '@/app/utils/animeUtil'

export default function TestPage () {
	const animeUtil = useAnimeUtil();
  const {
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
  } = animeUtil;
	

	return (
		<ScrollArea.Root height="100dvh" max-w="100%" >
			<ScrollArea.Viewport ref={viewportRef}>
				<ScrollArea.Content>
					<Box className="min-h-dvh w-full flex flex-col items-center justify-center overflow-hidden">
						<main className="flex flex-col items-center justify-center w-full gap-10 min-h-[90dvh] pt-25">

              <HStack>

                <Select.Root
                  value={selectedYear ? [selectedYear] : []}
                  defaultValue={selectedYear ? [selectedYear] : []}
                  collection={yearList}
                  size="sm"
                  width="140px"
                  onValueChange={(e) => handleYearChange(e.value[0])}
                >

                  <Select.HiddenSelect />
                  <Select.Label>Select Year</Select.Label>
                  <Select.Control>
                    <Select.Trigger>
                      <Select.ValueText placeholder="Select Year" />
                    </Select.Trigger>
                    <Select.IndicatorGroup>
                      <Select.Indicator />
                    </Select.IndicatorGroup>
                  </Select.Control>
                  <Portal>
                    <Select.Positioner>
                      <Select.Content>
                        {yearList.items.map((year) => (
                          <Select.Item item={year} key={year.value}>
                            {year.label}
                            <Select.ItemIndicator />
                          </Select.Item>
                        ))}
                      </Select.Content>
                    </Select.Positioner>
                  </Portal>
                </Select.Root>
                
                <Select.Root
                  value={selectedSeason ? [selectedSeason] : []}
                  defaultValue={selectedSeason ? [selectedSeason] : []}
                  collection={seasonOptions}
                  size="sm"
                  width="140px"
                  onValueChange={(e) => handleSeasonChange(e.value[0])}
                >

                  <Select.HiddenSelect />
                  <Select.Label>Select Season</Select.Label>
                  <Select.Control>
                    <Select.Trigger>
                      <Select.ValueText placeholder="Select Season" />
                    </Select.Trigger>
                    <Select.IndicatorGroup>
                      <Select.Indicator />
                    </Select.IndicatorGroup>
                  </Select.Control>
                  <Portal>
                    <Select.Positioner>
                      <Select.Content>
                        {seasonOptions.items.map((i) => (
                          <Select.Item item={i} key={i.value}>
                            {i.label}
                            <Select.ItemIndicator />
                          </Select.Item>
                        ))}
                      </Select.Content>
                    </Select.Positioner>
                  </Portal>
                </Select.Root>
              </HStack>

              <AnimeCard animeList={animeList} />
        
							{paginator(
                maxPage,
                currentPage,
                (page) => {
                  if (currentSeason) {
                    getAnimeBySeason(currentSeason, page);
                  } else {
                    getAnimeSeasonsNow(page);
                  }
                }
              )}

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

export function AnimeCard({ animeList }: { animeList: any[] }) {
  const gotoMyAnimeListPage = (link: string) : void => {
    window.open(link, "_blank")
  }
  return (
    <Box className="grid grid-cols-5 gap-4 place-content-around max-sm:grid-cols-2" paddingInline={{base: "20px", sm: ""}}>
    {/* <Box className="flex flex-row flex-wrap gap-5 justify-evenly" paddingInline={{base: "20px", sm: ""}}> */}
      {animeList.map((anime, index) => (
        <Card.Root 
          maxW={{ base: "100%" }} 
          minW={{ base: "100%" }} 
          overflow="hidden"
          cursor="pointer" 
          key={index} 
          variant="elevated" 
          onClick={() => gotoMyAnimeListPage(anime.url)}>
          <Image
            src={anime.images.jpg.image_url}
            alt={`${anime.title}-image`}
          />
          <Card.Body gap="2">
            <Card.Title fontSize={14}>{anime.title}</Card.Title>
            <Card.Description className="line-clamp-3" fontSize={12}>
              {anime.synopsis}
            </Card.Description>
          </Card.Body>
        </Card.Root>
      ))}
    </Box>
  ) 
}


export function paginator(
  maxPage: number,
  currentPage: number,
  onPageChange: (page: number) => void
) {
  const pages = Array.from({ length: maxPage }, (_, i) => i + 1)
  const { resolvedTheme } = useTheme();

  return (
    <Box className="flex flex-row gap-4 justify-center pb-10">
      {pages.map(page => (
        <Box
          key={page}
          h={10}
          w={10}
          className={`
            border flex items-center justify-center cursor-pointer
            transition
            ${page === currentPage ? resolvedTheme === "light" ? "bg-zinc-700 text-white" : "bg-white text-black" : ""}
          `}
          onClick={() => onPageChange(page)}
          rounded={5}
        >
          {page}
        </Box>
      ))}
    </Box>  
  )
}
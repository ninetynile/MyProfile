"use client";

import { Text, Button, Box, ScrollArea, IconButton, Card, Image} from "@chakra-ui/react";
import { TypeAnimation } from "react-type-animation";
import { LuArrowDownToLine, LuArrowUp } from "react-icons/lu";
import { useEffect, useRef, useState } from "react";
import { LuMapPin, LuArrowUpRight } from "react-icons/lu";
import { motion } from "framer-motion";
import axios from "axios";
import { useTheme } from "next-themes";

export default function CursorFollow() {
	const [ showTop, setShowTop ] = useState<boolean>(false);
  const [ maxPage, setMaxPage ] = useState<number>(0)
  const [ currentPage, setCurrentPage ] = useState<number>(1)
  const [ animeList, setAnimeList ] = useState<any[]>([])
  const fetchedRef = useRef(false)

  useEffect(() => {
    if (fetchedRef.current) return
    fetchedRef.current = true
    getAnimeSeasonsNow(1)
  }, [])

  const getAnimeSeasonsNow = async (page: number) => {
    try {
      let res = null;
      if (page > 1) {
        res = await axios.get(`https://api.jikan.moe/v4/seasons/now?page=${page}`)
      } else {
        res = await axios.get(`https://api.jikan.moe/v4/seasons/now`)
      }
      setMaxPage(res.data.pagination.last_visible_page)
      setCurrentPage(res.data.pagination.current_page)
      setAnimeList(res.data.data)
    } catch (error) {
      console.log(error)
    }
  }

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

	return (
		<ScrollArea.Root height="100dvh" max-w="100%" >
			<ScrollArea.Viewport ref={viewportRef}>
				<ScrollArea.Content>
					<Box className="min-h-dvh w-full flex flex-col items-center justify-center overflow-hidden">
						<main className="flex flex-col items-center justify-center w-full gap-10 min-h-[90dvh] pt-25">

              {animeCard(animeList)}
        
							{paginator(maxPage, currentPage, getAnimeSeasonsNow)}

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

export function animeCard(
  animeList: any[]
) {
  return (
    <Box className="grid grid-cols-5 gap-4 place-content-around max-sm:grid-cols-2" paddingInline={{base: "20px", sm: ""}}>
    {/* <Box className="flex flex-row flex-wrap gap-5 justify-evenly" paddingInline={{base: "20px", sm: ""}}> */}
      {animeList.map((anime, index) => (
        <Card.Root maxW={{ base: "100%" }} minW={{ base: "100%" }} overflow="hidden" key={index} variant="elevated">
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
          {/* <Card.Footer gap="2">
            <Button variant="solid">Buy now</Button>
            <Button variant="ghost">Add to cart</Button>
          </Card.Footer> */}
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
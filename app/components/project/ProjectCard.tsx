"use client";

import { Card, Image, Button, Box, Badge } from "@chakra-ui/react";
import Link from "next/link";

type ProjectCardProps = {
  title: string;
  description: string;
  image: string;
  href: string;
  current_status: string;
};

export default function ProjectCard({
  title,
  description,
  image,
  href,
  current_status
}: ProjectCardProps) {
  return (
    <Card.Root
      maxW="sm"
      minH="3/5"
      maxH="3/5"
      overflow="hidden"
      className="shadow-[15px_15px_30px_rgb(25,25,25),-15px_-15px_30px_rgb(60,60,60)]"
    >
      <Image
        src={image}
        alt={title}
        maxW="sm"
        minH="100px"
        height="200px"
        maxH="200px"
        objectFit="cover"
      />

      <Card.Body gap="2">
        <Card.Title>{title}</Card.Title>
        <Card.Description>{description}</Card.Description>
      </Card.Body>

      <Card.Footer gap="2">
        <Box className="flex flex-row items-end justify-between w-full">
          <Link href={href} target="_blank">
            <Button variant="solid">Visit</Button>
          </Link>
          <Badge variant="outline" colorPalette="red" size="sm">{current_status}</Badge>
        </Box>
      </Card.Footer>
    </Card.Root>
  );
}

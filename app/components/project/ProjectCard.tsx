"use client";

import { Card, Image, Button } from "@chakra-ui/react";
import Link from "next/link";

type ProjectCardProps = {
  title: string;
  description: string;
  image: string;
  href: string;
};

export default function ProjectCard({
  title,
  description,
  image,
  href,
}: ProjectCardProps) {
  return (
    <Card.Root
      maxW="sm"
      minH="3/5"
      maxH="3/5"
      overflow="hidden"
      className="shadow-white"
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
        <Link href={href} target="_blank">
          <Button variant="solid">Visit</Button>
        </Link>
      </Card.Footer>
    </Card.Root>
  );
}

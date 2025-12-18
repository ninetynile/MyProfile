"use client";
import { Text, Show, Heading, DataList, Button, Card, Image } from "@chakra-ui/react";
import Link from "next/link";

export default function Home() {
    return (
        <div className="min-h-screen w-full pt-24 bg-zinc-900 flex flex-col items-center justify-center gap-4">
            <Heading size="2xl">Project</Heading>
            <main className="flex justify-center flex-wrap gap-10 h-full max-w-9/10 pb-10">
                <Card.Root maxW="sm" minH="3/5" maxH="3/5" overflow="hidden" className="shadow-white">
                    <Image maxW="sm" minH="100px" height="200px" maxH="200px"
                        src="/project-image/FIFO-Allocation.jpeg"
                        alt="FIFO Allocation"
                        objectFit="cover"
                    />
                    <Card.Body gap="2">
                        <Card.Title>FIFO Allocation</Card.Title>
                        <Card.Description>
                            This project helps operator consider next lots to combine and run on each machine.
                        </Card.Description>
                    </Card.Body>
                    <Card.Footer gap="2">
                        <Link href="http://43.72.20.56/Production/PDC/FIFOAllocation" target="_blank">
                            <Button variant="solid">Visit</Button>
                        </Link>
                        <Button variant="ghost">Code</Button>
                    </Card.Footer>
                </Card.Root>

                <Card.Root maxW="sm" minH="3/5" maxH="3/5" overflow="hidden">
                    <Image maxW="sm" minH="100px" height="200px" maxH="200px"
                        src="/project-image/FIFO-Suggestion.jpeg"
                        alt="FIFO Allocation"
                        objectFit="cover"
                    />
                    <Card.Body gap="2">
                        <Card.Title>FIFO Suggestion</Card.Title>
                        <Card.Description>
                            This project helps to prioritise lots.
                        </Card.Description>
                    </Card.Body>
                    <Card.Footer gap="2">
                        <Link href="http://43.72.20.56/Production/PDC/FIFOSuggestion" target="_blank">
                            <Button variant="solid">Visit</Button>
                        </Link>
                        <Button variant="ghost">Code</Button>
                    </Card.Footer>
                </Card.Root>

                <Card.Root maxW="sm" minH="3/5" maxH="3/5" overflow="hidden">
                    <Image maxW="sm" minH="100px" height="200px" maxH="200px"
                        src="/project-image/LimitTime.jpeg"
                        alt="LimitTime"
                        objectFit="cover"
                    />
                    <Card.Body gap="2">
                        <Card.Title>Limit Time Control</Card.Title>
                        <Card.Description>
                            This project display all lots that near limit time and over limit time.
                        </Card.Description>
                    </Card.Body>
                    <Card.Footer gap="2">
                        <Link href="http://43.72.20.56/Production/PDC/limittime" target="_blank">
                            <Button variant="solid">Visit</Button>
                        </Link>
                        <Button variant="ghost">Code</Button>
                    </Card.Footer>
                </Card.Root>

                <Card.Root maxW="sm" minH="3/5" maxH="3/5" overflow="hidden">
                    <Image maxW="sm" minH="100px" height="200px" maxH="200px"
                        src="/project-image/NAVI.jpeg"
                        alt="NAVI"
                        objectFit="cover"
                    />
                    <Card.Body gap="2">
                        <Card.Title>NAVI</Card.Title>
                        <Card.Description>
                            This project work as center layout of each building.
                        </Card.Description>
                    </Card.Body>
                    <Card.Footer gap="2">
                        <Link href="http://43.72.20.56/CompanyManage/Layout/" target="_blank">
                            <Button variant="solid">Visit</Button>
                        </Link>
                        <Button variant="ghost">Code</Button>
                    </Card.Footer>
                </Card.Root>
                 
            </main>
        </div>
    );
}

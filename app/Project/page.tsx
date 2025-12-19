"use client";

import { Text, Box } from "@chakra-ui/react";
import ProjectCard from "@/app/components/project/ProjectCard";

const projects = [
  {
    title: "FIFO Allocation",
    description:
      "This project helps operator consider next lots to combine and run on each machine.",
    image: "/project-image/FIFO-Allocation.jpeg",
    href: "http://43.72.20.56/Production/PDC/FIFOAllocation",
	current_status: 'internal',
	stack: ['Vue3', 'JavaScript', 'Bootstrap5', 'DotNet5']
  },
  {
    title: "FIFO Suggestion",
    description: "This project helps to prioritise lots.",
    image: "/project-image/FIFO-Suggestion.jpeg",
    href: "http://43.72.20.56/Production/PDC/FIFOSuggestion",
	current_status: 'internal',
	stack: ['Vue3', 'JavaScript', 'Bootstrap5', 'DotNet5']
  },
  {
    title: "Limit Time Control",
    description:
      "This project displays lots that are near or over limit time.",
    image: "/project-image/LimitTime.jpeg",
    href: "http://43.72.20.56/Production/PDC/limittime",
	current_status: 'internal',
	stack: ['Vue3', 'JavaScript', 'Bootstrap5', 'DotNet5']
  },
  {
    title: "NAVI",
    description: "This project works as center layout of each building.",
    image: "/project-image/NAVI.jpeg",
    href: "http://43.72.20.56/CompanyManage/Layout/",
	current_status: 'internal',
	stack: ['Vue3', 'JavaScript', 'Bootstrap5', 'DotNet5']
  },
  {
    title: "Dispatch",
    description:
      "This project is created to monitor lot transfer instructions.",
    image: "/project-image/Dispatch.jpeg",
    href: "http://localhost:5173/lottrnmonitor",
	current_status: 'internal',
	stack: ['Vue3', 'JavaScript', 'Bootstrap5', 'DotNet5']
  },
];

export default function Project() {
  return (
    <div className="min-h-screen w-full pt-24 flex flex-col items-center gap-4 overflow-hidden">
      <Text fontSize="4xl">Projects</Text>

      <main className="flex justify-center flex-wrap gap-10 h-full max-w-[90%] pb-10">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </main>
    </div>
  );
}

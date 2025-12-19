"use client";

import { Text } from "@chakra-ui/react";
import ProjectCard from "@/app/components/project/ProjectCard";

const projects = [
  {
    title: "FIFO Allocation",
    description:
      "This project helps operator consider next lots to combine and run on each machine.",
    image: "/project-image/FIFO-Allocation.jpeg",
    href: "http://43.72.20.56/Production/PDC/FIFOAllocation",
  },
  {
    title: "FIFO Suggestion",
    description: "This project helps to prioritise lots.",
    image: "/project-image/FIFO-Suggestion.jpeg",
    href: "http://43.72.20.56/Production/PDC/FIFOSuggestion",
  },
  {
    title: "Limit Time Control",
    description:
      "This project displays lots that are near or over limit time.",
    image: "/project-image/LimitTime.jpeg",
    href: "http://43.72.20.56/Production/PDC/limittime",
  },
  {
    title: "NAVI",
    description: "This project works as center layout of each building.",
    image: "/project-image/NAVI.jpeg",
    href: "http://43.72.20.56/CompanyManage/Layout/",
  },
  {
    title: "Dispatch",
    description:
      "This project is created to monitor lot transfer instructions.",
    image: "/project-image/Dispatch.jpeg",
    href: "http://localhost:5173/lottrnmonitor",
  },
];

export default function Project() {
  return (
    <div className="min-h-screen w-full pt-24 bg-zinc-900 flex flex-col items-center gap-4">
      <Text fontSize="4xl">Project</Text>

      <main className="flex justify-center flex-wrap gap-10 h-full max-w-[90%] pb-10">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </main>
    </div>
  );
}

"use client";

import React from "react";
import CopilotChat from "@/app/components/ai/CopilotChat";
import { Text, Box } from "@chakra-ui/react";

export default function Project() {
  return (
    <div className="min-h-screen w-full pt-20 flex flex-col items-center gap-4 overflow-hidden w-100">
      <Text fontSize="4xl">My Copilot</Text>

      <CopilotChat />
{/* 
      <main className="flex justify-center flex-wrap gap-10 h-full max-w-[90%] pb-10">
        <div>
            <h1>Customer Assistant</h1>
            <CopilotChat />
        </div>
      </main> */}
    </div>
  );
}

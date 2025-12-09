"use client";

import React from "react";
import { useRouter } from "next/navigation";

interface SidePanelProps {
  selectedOption: string;
}

const SidePanel: React.FC<SidePanelProps> = ({ selectedOption }) => {
  const router = useRouter();

  const handleNavigation = (option: string) => {
    if (option === "overview") router.push("/dashboard");
    if (option === "analysis") router.push("/analysis");
  };

  return (
    <div className="w-[20%] bg-linear-to-b from-red-700 to-indigo-700 h-full pt-4">
      <ul className="space-y-2">

        {/* Overview */}
        <li
          className={`cursor-pointer p-3 rounded-md text-white transition-all
          ${selectedOption === "overview" ? "bg-white/30" : "hover:bg-white/10"}`}
          onClick={() => handleNavigation("overview")}
        >
          Overview
        </li>

        {/* Analysis */}
        <li
          className={`cursor-pointer p-3 rounded-md text-white transition-all
          ${selectedOption === "analysis" ? "bg-white/30" : "hover:bg-white/10"}`}
          onClick={() => handleNavigation("analysis")}
        >
          Analysis
        </li>
      </ul>
    </div>
  );
};

export default SidePanel;

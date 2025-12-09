"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Box, Typography, TextField } from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { useQuery } from "@tanstack/react-query";
import { getPages } from "../../auditLogger";
import Header from "../../../header";
import SidePanel from "../../../sidePannel";

// ----------------------
// Types
// ----------------------
type Page = {
  pageSessionId: string;
  startTime: string;
};

type PagesResponse = {
  success: boolean;
  result: Page[];
};

const Pages = () => {
  const router = useRouter();

  // Extract sessionId from URL (App Router)
  const sessionId = typeof window !== "undefined"
    ? window.location.pathname.split("/")[2]
    : "";

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");

  // ----------------------
  // Fetch Data
  // ----------------------
  const { data, isLoading, isError, error } = useQuery<PagesResponse>({
    queryKey: ["sessionPages", sessionId],
    queryFn: () => getPages(sessionId),
    enabled: !!sessionId,
  });

  // ----------------------
  // Group pages by prefix
  // ----------------------
  const groupedData: Record<string, Page[]> =
    data?.result
      ?.filter((p) => !!p.pageSessionId)
      .reduce((acc: Record<string, Page[]>, page: Page) => {
        const type = page.pageSessionId.split("-")[0];
        if (!acc[type]) acc[type] = [];
        acc[type].push(page);
        return acc;
      }, {}) || {};

  // ----------------------
  // Filtering with search
  // ----------------------
  const filteredGroupedData = Object.entries(groupedData)
    .map(([type, pages]: [string, Page[]]) => {
      const filtered = pages.filter((page: Page) =>
        page.pageSessionId.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return [type, filtered] as [string, Page[]];
    })
    .filter(([_, pages]) => pages.length > 0);

  // ----------------------
  // UI Handlers
  // ----------------------
  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const goToLogDetails = (pageSessionId: string) => {
    router.push(`/dashboard/${sessionId}/Pages/${pageSessionId}/logDetails`);
  };

  if (isLoading) return <Typography>Loading pages...</Typography>;
  if (isError) return <Typography>Error: {String(error)}</Typography>;

  return (
    <div className=" ml-[2%] mt-[2%]">
      <Box>
        <Typography variant="h5" gutterBottom>
          Pages for Session ID: {sessionId}
        </Typography>

        {/* Search Box */}
        <div className="mb-4 flex justify-end">
          <TextField
            label="Search by Page"
            variant="outlined"
            style={{ width: 300 }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Scrollable Data */}
        <div
          style={{ maxHeight: "calc(100vh - 150px)" }}
          className="overflow-y-auto"
        >
          {filteredGroupedData.map(([pageType, pages]) => (
            <Box key={pageType} sx={{ mb: 2 }}>
              <div className="border border-gray-300 shadow-sm rounded-[5px]">

                {/* Section Header */}
                <div className="flex justify-between items-center p-2 bg-gray-100 border-b rounded-[5px] border-gray-300">
                  <Typography className="text-lg font-bold">
                    {pageType.toUpperCase()}
                  </Typography>

                  {openSections[pageType] ? (
                    <ExpandLess
                      className="cursor-pointer"
                      onClick={() => toggleSection(pageType)}
                    />
                  ) : (
                    <ExpandMore
                      className="cursor-pointer"
                      onClick={() => toggleSection(pageType)}
                    />
                  )}
                </div>

                {/* Section Content */}
                {openSections[pageType] && (
                  <div>
                    {pages.map((page: Page) => (
                      <div
                        key={page.pageSessionId}
                        className="flex justify-between items-center p-2 border-b border-gray-300 cursor-pointer hover:bg-gray-50"
                        onClick={() => goToLogDetails(page.pageSessionId)}
                      >
                        <Typography sx={{ flex: 1 }}>
                          {page.pageSessionId}
                        </Typography>

                        <Typography sx={{ flex: 1 }}>
                          {new Date(page.startTime).toLocaleString()}
                        </Typography>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Box>
          ))}
        </div>
      </Box>
    </div>
  );
};

export default Pages;

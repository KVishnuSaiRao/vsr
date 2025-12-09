"use client";
import * as React from "react";
import { PieChart } from "@mui/x-charts";
import { Box } from "@mui/material";

export default function BasicPie() {
  const data = [
    { id: 0, value: 10, label: "series A" },
    { id: 1, value: 15, label: "series B" },
    { id: 2, value: 20, label: "series C" },
  ];

  return (
    <Box display="flex" flexWrap="wrap" gap={2}>
      <Box flex="1 1 100%">
        <div className="bg-white shadow-lg border rounded-lg p-4">
          <PieChart
            series={[{ data }]}
            width={400}
            height={200}
          />
        </div>
      </Box>
    </Box>
  );
}

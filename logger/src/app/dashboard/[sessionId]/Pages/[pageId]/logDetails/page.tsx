"use client";

import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import Header from "../../../../../header";
import SidePanel from "../../../../../sidePannel";

// Dummy data for testing
const dummyLogDetails = [
  {
    timestamp: "2025-01-01T10:00:00Z",
    type: "info",
    message: "User logged in",
    user: "John Doe",
    metadata: { ip: "192.168.1.1", location: "USA" },
  },
  {
    timestamp: "2025-01-01T11:30:00Z",
    type: "warning",
    message: "Password attempt failed",
    user: "Alice",
    metadata: { ip: "192.168.1.2", location: "UK" },
  },
  {
    timestamp: "2025-01-01T12:15:00Z",
    type: "error",
    message: "Page crashed",
    user: "Bob",
    metadata: { errorCode: 500, description: "Internal server error" },
  },
];

const CollapsibleList: React.FC = () => {
  const [openDetails, setOpenDetails] = useState<Record<string, boolean>>({});
  const [nestedOpenSections, setNestedOpenSections] = useState<Record<string, boolean>>({});

  const handleNestedToggle = (key: string) => {
    setNestedOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleToggleDetails = (key: string) => {
    setOpenDetails((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderDetails = (details: any, prefix = "") => {
    return Object.entries(details).map(([key, value]) => {
      const uniqueKey = `${prefix}-${key}`;
      const isObject = typeof value === "object" && value !== null;

      if (Array.isArray(value)) {
        return (
          <Box key={uniqueKey} sx={{ ml: 2 }}>
            <Typography fontWeight="bold">{key}:</Typography>
            {value.map((item, idx) => (
              <Box key={idx} sx={{ ml: 2 }}>
                {renderDetails(item, `${uniqueKey}-${idx}`)}
              </Box>
            ))}
          </Box>
        );
      }

      return (
        <Box key={uniqueKey} sx={{ ml: 2, mb: 1 }}>
          <Box display="flex" alignItems="center">
            {isObject && (
              <Box
                sx={{ cursor: "pointer" }}
                onClick={() => handleNestedToggle(uniqueKey)}
              >
                {nestedOpenSections[uniqueKey] ? <ExpandLess /> : <ExpandMore />}
              </Box>
            )}
            <Typography fontWeight="bold" sx={{ minWidth: "150px", ml: isObject ? 1 : 0 }}>
              {key}:
            </Typography>
            {!isObject && <Typography sx={{ ml: 1 }}>{String(value)}</Typography>}
          </Box>
          {isObject && nestedOpenSections[uniqueKey] && (
            <Box sx={{ ml: 2, maxHeight: 150, overflowY: "auto" }}>
              {renderDetails(value, uniqueKey)}
            </Box>
          )}
        </Box>
      );
    });
  };

  return (
        <Box className=" ml-[5%] mt-[5%]">
          <Box
            sx={{
              height: "80vh",
              overflowY: "auto",
              p: 2,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Timeline position="alternate">
              {dummyLogDetails.map((group, index) => {
                const isRightAligned = index % 2 !== 0;
                return (
                  <TimelineItem key={group.timestamp}>
                    <TimelineSeparator>
                      <TimelineDot
                        sx={{
                          backgroundColor:
                            group.type === "error"
                              ? "red"
                              : group.type === "warning"
                              ? "orange"
                              : group.type === "info"
                              ? "blue"
                              : "green",
                        }}
                      />
                      {index < dummyLogDetails.length - 1 && <TimelineConnector />}
                    </TimelineSeparator>
                    <TimelineContent>
                      <Box
                        sx={{
                          backgroundColor: "white",
                          borderRadius: 4,
                          p: 2,
                          mb: 2,
                          border: "1px solid #ddd",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: isRightAligned ? "flex-end" : "flex-start",
                          width: "100%",
                        }}
                      >
                        <Typography
                          fontWeight="bold"
                          textAlign={isRightAligned ? "right" : "left"}
                        >
                          {new Date(group.timestamp).toLocaleString()}
                        </Typography>
                        <Typography
                          color="gray"
                          textAlign={isRightAligned ? "right" : "left"}
                        >
                          {group.type}
                        </Typography>

                        <Box sx={{ mt: 2, width: "100%" }}>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: isRightAligned ? "flex-end" : "flex-start",
                              alignItems: "center",
                            }}
                          >
                            <Typography
                              fontWeight="bold"
                              textAlign={isRightAligned ? "right" : "left"}
                              mr={isRightAligned ? 0 : 1}
                              ml={isRightAligned ? 1 : 0}
                            >
                              Message:
                            </Typography>
                            <Typography>{group.message}</Typography>
                          </Box>

                          <Box
                            sx={{
                              mt: 2,
                              display: "flex",
                              justifyContent: isRightAligned ? "flex-end" : "flex-start",
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                cursor: "pointer",
                                flexDirection: isRightAligned ? "row-reverse" : "row",
                              }}
                              onClick={() => handleToggleDetails(group.timestamp)}
                            >
                              <Typography fontWeight="bold" mr={isRightAligned ? 0 : 1} ml={isRightAligned ? 1 : 0}>
                                Details
                              </Typography>
                              {openDetails[group.timestamp] ? <ExpandLess /> : <ExpandMore />}
                            </Box>
                          </Box>

                          {openDetails[group.timestamp] && (
                            <Box
                              sx={{
                                mt: 1,
                                maxHeight: 200,
                                overflowY: "auto",
                                border: "1px solid #ccc",
                                borderRadius: 4,
                                p: 1,
                                width: "100%",
                              }}
                            >
                              {renderDetails(group)}
                            </Box>
                          )}
                        </Box>
                      </Box>
                    </TimelineContent>
                  </TimelineItem>
                );
              })}
            </Timeline>
          </Box>
      </Box>
  );
};

export default CollapsibleList;

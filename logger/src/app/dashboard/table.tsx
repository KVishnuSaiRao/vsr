"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Drawer,
  Button,
  TextField,
  Divider,
  Select,
  MenuItem,
} from "@mui/material";
import { useRouter } from "next/navigation";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import CloseIcon from "@mui/icons-material/Close";
import { SelectChangeEvent } from "@mui/material/Select";

// Dummy data instead of API
const dummySessions: Array<{ _id: string; user: string; startTime: string }> = [
  { _id: "session-001", user: "John Doe", startTime: "2025-01-01T10:00:00Z" },
  { _id: "session-002", user: "Alice", startTime: "2025-01-01T11:30:00Z" },
  { _id: "session-003", user: "Bob", startTime: "2025-01-01T12:15:00Z" },
];

const CollapsibleList: React.FC = () => {
  const [filters, setFilters] = useState<
    Array<{ selectedKey: string; selectedValue: string }>
  >([]);
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);
  const [selectedField, setSelectedField] = useState("");
  const [selectedValue, setSelectedValue] = useState("");

  const router = useRouter();

  const handleRowClick = (sessionId: string) => {
    router.push(`/dashboard/${sessionId}/Pages`);
  };

  const handleFilterMenuToggle = () => {
    setFilterMenuOpen((prev) => !prev);
  };

  const handleFieldChange = (event: SelectChangeEvent<string>) => {
    setSelectedField(event.target.value);
  };

  const handleValueChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(event.target.value);
  };

  const handleApplyFilter = () => {
    if (selectedField && selectedValue) {
      setFilters((prev) => [...prev, { selectedKey: selectedField, selectedValue }]);
      resetFilterInputs();
    }
  };

  const resetFilterInputs = () => {
    setSelectedField("");
    setSelectedValue("");
    setFilterMenuOpen(false);
  };

  const handleClearFilters = () => {
    setFilters([]);
  };

  const handleRemoveFilter = (index: number) => {
    setFilters((prev) => prev.filter((_, i) => i !== index));
  };

  // Filter sessions based on active filters
  const filteredSessions = dummySessions.filter((session) => {
    const startTimeString = new Date(session.startTime)
      .toISOString()
      .replace("T", " ")
      .split(".")[0]; // deterministic format to avoid hydration errors

    return filters.every((filter) => {
      const { selectedKey, selectedValue } = filter;
      switch (selectedKey) {
        case "user":
          return session.user.toLowerCase().includes(selectedValue.toLowerCase());
        case "sessionId":
          return session._id.toLowerCase().includes(selectedValue.toLowerCase());
        case "startTime":
          return startTimeString.includes(selectedValue);
        default:
          return true;
      }
    });
  });

  return (
    <Box className="w-[98%] relative">
      {/* Filter Button */}
      <Box sx={{ position: "absolute", right: 16, top: 16 }}>
        <IconButton onClick={handleFilterMenuToggle}>
          <FilterAltIcon />
        </IconButton>
      </Box>

      {/* Header */}
      <Box sx={{ mb: 1, px: 2 }}>
        <Box display="flex">
          <Typography sx={{ flex: 1, fontSize: 16 }}>User</Typography>
          <Typography sx={{ flex: 1, fontSize: 16 }}>Start Time</Typography>
          <Typography sx={{ flex: 1, fontSize: 16 }}>Session ID</Typography>
        </Box>
      </Box>

      {/* Session Rows */}
      <Box sx={{ maxHeight: "calc(100vh - 150px)", overflowY: "auto", mb: 4 }}>
        {filteredSessions.map((session) => (
          <Box
            key={session._id}
            sx={{ backgroundColor: "white", borderRadius: 1, mb: 2 }}
          >
            <Box
              className="flex items-center justify-between p-2 border-b border-gray-200 cursor-pointer"
              onClick={() => handleRowClick(session._id)}
            >
              <Typography sx={{ flex: 1, fontWeight: "bold" }}>{session.user}</Typography>
              <Typography sx={{ flex: 1 }}>
                {new Date(session.startTime)
                  .toISOString()
                  .replace("T", " ")
                  .split(".")[0]}
              </Typography>
              <Typography sx={{ flex: 1 }}>{session._id}</Typography>
            </Box>
          </Box>
        ))}
      </Box>

      {/* Filter Drawer */}
      <Drawer
        anchor="right"
        open={filterMenuOpen}
        onClose={handleFilterMenuToggle}
        sx={{
          "& .MuiDrawer-paper": {
            top: "8.715vh",
            height: "calc(100vh - 8.7vh)",
            width: 400,
          },
        }}
      >
        <Box sx={{ p: 2, position: "sticky", top: 0, zIndex: 10, bgcolor: "white" }}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Filters
            </Typography>
            <Box display="flex" alignItems="center">
              <span
                className="underline text-base pl-4 text-blue-600 cursor-pointer"
                onClick={handleClearFilters}
              >
                Clear Filters
              </span>
              <IconButton onClick={handleFilterMenuToggle}>
                <CloseIcon />
              </IconButton>
            </Box>
          </Box>
        </Box>

        <Divider />

        {/* Active Filters */}
        <Box sx={{ p: 2 }}>
          {filters.length > 0 ? (
            filters.map((filter, index) => (
              <Box
                key={index}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography>
                  {filter.selectedKey}: {filter.selectedValue}
                </Typography>
                <Button
                  onClick={() => handleRemoveFilter(index)}
                  size="small"
                  color="error"
                >
                  Remove
                </Button>
              </Box>
            ))
          ) : (
            <Typography>No active filters</Typography>
          )}
        </Box>

        {/* Filter Inputs */}
        <Box sx={{ p: 2 }}>
          <Select value={selectedField} onChange={handleFieldChange} displayEmpty fullWidth>
            <MenuItem value="" disabled>
              Select Filter Key
            </MenuItem>
            <MenuItem value="user">User</MenuItem>
            <MenuItem value="sessionId">Session ID</MenuItem>
            <MenuItem value="startTime">Start Time</MenuItem>
          </Select>
        </Box>
        <Box sx={{ p: 2 }}>
          <TextField
            label="Filter Value"
            value={selectedValue}
            onChange={handleValueChange}
            fullWidth
          />
        </Box>

        {/* Filter Actions */}
        <Box sx={{ p: 2, display: "flex", justifyContent: "space-between" }}>
          <Button variant="outlined" color="secondary" onClick={resetFilterInputs}>
            Cancel
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={handleApplyFilter}
            disabled={!selectedField || !selectedValue}
          >
            Apply
          </Button>
        </Box>
      </Drawer>
    </Box>
  );
};

export default CollapsibleList;

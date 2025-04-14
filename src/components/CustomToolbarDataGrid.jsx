import { useTheme } from "@emotion/react";
import React from "react";
import { tokens } from "../theme";
import { Box } from "@mui/material";
import { GridToolbar, GridToolbarQuickFilter } from "@mui/x-data-grid";

const CustomToolbarDataGrid = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      p={1}
      sx={{
        borderBottom: "1px solid #ccc" // Add your desired border here
      }}
    >
      <Box
        sx={{
          display: "flex",
          gap: "8px",

          "& .MuiButtonBase-root": {
            backgroundColor: "#bbb", // Buttons background
            color: theme.palette.mode === "dark" ? "#fff" : "#000", // Text color
            borderRadius: "5px",

            padding: "5px 10px",
            minWidth: "40px",
            "&:hover": {
              backgroundColor: "#999" // Darker shade on hover
            }
          }
        }}
      >
        <GridToolbar />
      </Box>

      <Box
        sx={{
          background: "f2f0f0", // Background for the search bar
          padding: "5px",
          borderRadius: "5px",
          display: "flex",
          alignItems: "center",
          "& .MuiInputBase-root": {
            borderRadius: "4px",
            paddingLeft: "4px",
            border:
              theme.palette.mode === "dark"
                ? "1px solid rgb(208, 207, 207)"
                : `1px solid ${colors.grey[900]}` // Change the border color for light mode if needed
          }
        }}
      >
        <GridToolbarQuickFilter />
      </Box>
    </Box>
  );
};

export default CustomToolbarDataGrid;

// Primary Toolbar (new version with fixed colors)
export const PrimaryToolbar = () => {
  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      p={1}
      sx={{
        borderBottom: "1px solid #ccc",
        mb: 2
      }}
    >
      <Box
        sx={{
          display: "flex",
          gap: "8px",
          "& .MuiButtonBase-root": {
            backgroundColor: "#1976d2", // Primary blue
            color: "#fff", // White text
            borderRadius: "5px",
            padding: "5px 10px",
            minWidth: "40px",
            "&:hover": {
              backgroundColor: "#1565c0" // Darker blue on hover
            }
          }
        }}
      >
        <GridToolbar />
      </Box>
      <Box
        sx={{
          background: "f2f0f0",
          padding: "5px",
          borderRadius: "5px",
          display: "flex",
          alignItems: "center",
          "& .MuiInputBase-root": {
            borderRadius: "4px",
            paddingLeft: "4px",
            border: "1px solid #ccc" // Simple border
          }
        }}
      >
        <GridToolbarQuickFilter />
      </Box>
    </Box>
  );
};

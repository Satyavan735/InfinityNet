import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const AllReportedIssues = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="All Reported Issues"
          subtitle="Welcome to your All Reported Issues"
        />
      </Box>
    </Box>
  );
};

export default AllReportedIssues;

import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const StaffAllocation = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Staff Allocation"
          subtitle="Welcome to your Staff Allocation"
        />
      </Box>
    </Box>
  );
};

export default StaffAllocation;

import { Box } from "@mui/material";
import React from "react";
import Header from "../../../components/Header";

const StaffDetails = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Staff Details"
          subtitle="Welcome to your Staff Details"
        />
      </Box>
    </Box>
  );
};

export default StaffDetails;

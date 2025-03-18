import { Box } from "@mui/material";
import React from "react";
import Header from "../../../components/Header";

const ServerDetails = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Server Details"
          subtitle="Welcome to your Server Details"
        />
      </Box>
    </Box>
  );
};

export default ServerDetails;

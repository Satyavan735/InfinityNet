import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const TroubleshootingStatus = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Troubleshooting Status"
          subtitle="Welcome to your Troubleshooting Status"
        />
      </Box>
    </Box>
  );
};

export default TroubleshootingStatus;

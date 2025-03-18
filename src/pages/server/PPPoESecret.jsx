import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const PPPoESecret = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="PPPoE Secret" subtitle="Welcome to your PPPoE Secret" />
      </Box>
    </Box>
  );
};

export default PPPoESecret;

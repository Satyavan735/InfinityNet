import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const Inbox = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="Inbox " subtitle="Welcome to your Balance Inbox" />
      </Box>
    </Box>
  );
};

export default Inbox;

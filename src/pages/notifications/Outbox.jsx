import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const Outbox = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="Outbox " subtitle="Welcome to your Balance Outbox" />
      </Box>
    </Box>
  );
};

export default Outbox;

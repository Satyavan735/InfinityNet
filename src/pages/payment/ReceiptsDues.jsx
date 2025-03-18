import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const ReceiptsDues = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Receipts Dues"
          subtitle="Welcome to your Receipts Dues"
        />
      </Box>
    </Box>
  );
};

export default ReceiptsDues;

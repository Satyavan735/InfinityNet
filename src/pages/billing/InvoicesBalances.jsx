import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const InvoicesBalances = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Invoices Balances"
          subtitle="Welcome to your Invoices Balances"
        />
      </Box>
    </Box>
  );
};

export default InvoicesBalances;

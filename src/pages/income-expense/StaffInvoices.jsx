import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const StaffInvoices = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Staff Invoices"
          subtitle="Welcome to your Staff Invoices"
        />
      </Box>
    </Box>
  );
};

export default StaffInvoices;

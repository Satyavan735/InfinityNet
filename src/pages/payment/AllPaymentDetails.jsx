import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const AllPaymentDetails = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="All Payment Details"
          subtitle="Welcome to your All Payment Details"
        />
      </Box>
    </Box>
  );
};

export default AllPaymentDetails;

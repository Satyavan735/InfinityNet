import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const AllCustomerDetails = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="All Customer Details"
          subtitle="Welcome to your All Customer Details"
        />
      </Box>
    </Box>
  );
};

export default AllCustomerDetails;

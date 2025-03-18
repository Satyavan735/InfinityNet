import { Box } from "@mui/material";
import React from "react";
import Header from "../../../components/Header";

const CompanyDetails = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Company Details"
          subtitle="Welcome to your Company Details"
        />
      </Box>
    </Box>
  );
};

export default CompanyDetails;

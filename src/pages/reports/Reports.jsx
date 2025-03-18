import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const Reports = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="Reports" subtitle="Welcome to your Reports" />
      </Box>
    </Box>
  );
};

export default Reports;

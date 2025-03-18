import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const Expenses = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="Expenses" subtitle="Welcome to your Expenses" />
      </Box>
    </Box>
  );
};

export default Expenses;

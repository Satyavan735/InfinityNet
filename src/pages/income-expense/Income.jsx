import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const Income = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="Income" subtitle="Welcome to your Income" />
      </Box>
    </Box>
  );
};

export default Income;

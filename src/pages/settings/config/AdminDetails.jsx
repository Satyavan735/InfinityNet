import { Box } from "@mui/material";
import React from "react";
import Header from "../../../components/Header";

const AdminDetails = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Admin Details"
          subtitle="Welcome to your Admin Details"
        />
      </Box>
    </Box>
  );
};

export default AdminDetails;

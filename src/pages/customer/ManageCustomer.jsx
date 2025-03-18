import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const ManageCustomer = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Manage Customer"
          subtitle="Welcome to your Manage Customer"
        />
      </Box>
    </Box>
  );
};

export default ManageCustomer;

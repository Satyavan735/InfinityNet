import { Box } from "@mui/material";
import React from "react";
import Header from "../../../components/Header";

const ManageInternetPlans = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Manage Internet Plans"
          subtitle="Welcome to your Manage Internet Plans"
        />
      </Box>
    </Box>
  );
};

export default ManageInternetPlans;

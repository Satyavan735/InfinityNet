import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";

const BalanceReminder = () => {
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Balance Reminder "
          subtitle="Welcome to your Balance Reminder "
        />
      </Box>
    </Box>
  );
};

export default BalanceReminder;

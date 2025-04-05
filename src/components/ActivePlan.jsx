import React from "react";
import { useLocation } from "react-router-dom";
import { PageTitle } from "./ContentSections";
import { Box, Typography } from "@mui/material";

const ActivePlan = () => {
  const { state } = useLocation();
  const connectionId = state?.connectionId;
  console.log(connectionId);
  return (
    <>
      <PageTitle
        title={"Active Plan"}
        desc={
          " Enjoy reliable connectivity, no hidden charges, and 24/7 customer support. Upgrade today and experience the fastest internet at the best price! 🚀"
        }
      />
      <Box sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Your Active Internet Plan
        </Typography>
        {connectionId && (
          <Typography variant="body1">Connection ID: {connectionId}</Typography>
        )}
        {/* Add your plan details and installation information here */}
      </Box>
    </>
  );
};

export default ActivePlan;

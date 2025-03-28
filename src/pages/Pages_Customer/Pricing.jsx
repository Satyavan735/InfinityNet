import React from "react";
import { Container, Typography } from "@mui/material";

const Pricing = () => {
  return (
    <Container sx={{ mt: 10, textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        Pricing Plans
      </Typography>
      <Typography variant="body1">Check out our pricing options.</Typography>
    </Container>
  );
};

export default Pricing;

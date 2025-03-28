import React from "react";
import { Container, Typography } from "@mui/material";

const Features = () => {
  return (
    <Container sx={{ mt: 10, textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        Our Features
      </Typography>
      <Typography variant="body1">Discover the features we offer.</Typography>
    </Container>
  );
};

export default Features;

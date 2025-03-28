import React from "react";
import { Container, Typography } from "@mui/material";

const Services = () => {
  return (
    <Container sx={{ mt: 10, textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        Our Services
      </Typography>
      <Typography variant="body1">We offer a variety of services.</Typography>
    </Container>
  );
};

export default Services;

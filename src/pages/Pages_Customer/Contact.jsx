import React from "react";
import { Container, Typography } from "@mui/material";

const Contact = () => {
  return (
    <Container sx={{ mt: 10, textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        Contact Us
      </Typography>
      <Typography variant="body1">Get in touch with us.</Typography>
    </Container>
  );
};

export default Contact;

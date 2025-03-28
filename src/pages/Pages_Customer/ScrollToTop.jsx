import React from "react";
import { Fade, IconButton } from "@mui/material";
import { ArrowUpward } from "@mui/icons-material";

const ScrollToTop = ({ showScroll }) => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <Fade in={showScroll}>
      <IconButton
        color="primary"
        onClick={scrollToTop}
        sx={{
          position: "fixed",
          bottom: 16,
          right: 16,
          backgroundColor: "white",
          borderRadius: "50%",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)",
          "&:hover": { backgroundColor: "#ddd" }
        }}
      >
        <ArrowUpward />
      </IconButton>
    </Fade>
  );
};

export default ScrollToTop;

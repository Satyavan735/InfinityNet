import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Stack,
  Box,
  CssBaseline,
  useTheme
} from "@mui/material";
import { NavLink } from "react-router-dom";
import { tokens } from "../../theme";

const NavigationBar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <>
      <CssBaseline />

      {/* Top Bar */}
      <Box
        sx={{
          backgroundColor: `${colors.primary[500]}`,
          color: "#f7f7f7",
          py: "10px",
          px: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <Typography variant="h5" sx={{ fontSize: "0.8rem" }}>
          InfinityNet – Where Speed Meets Reliability.
        </Typography>

        {/* Sign In / Sign Up Buttons (Moved to Top Bar) */}
        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            component={NavLink}
            to="/signin"
            sx={{
              color: "#f7f7f7",
              height: "30px",
              fontSize: "13px",
              borderColor: "#fff"
            }}
          >
            SIGN IN
          </Button>
          <Button
            component={NavLink}
            to="/signup"
            sx={{
              height: "30px",
              fontSize: "13px",
              backgroundColor: "#f7f7f7",
              color: "#2a2c30",
              "&:hover": { backgroundColor: "#e0e0e0" }
            }}
          >
            SIGN UP
          </Button>
        </Stack>
      </Box>

      {/* Navigation Bar */}
      <AppBar
        position="relative"
        sx={{
          backgroundColor: "#fefefe",
          boxShadow:
            "0 6px 24px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(0, 0, 0, 0.08)",
          borderBottom: "1px solid #e3eaf0",
          padding: 0
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <img
            src="/images/Infinity Net Main Logo White.svg" // Replace with actual logo path
            alt="InfinityNet Logo"
            style={{
              margin: "10px 0px 10px 5%",
              width: "190px",
              height: "20px !important",
              marginRight: "8px"
            }}
          />

          {/* Navigation Links */}
          <Stack direction="row" spacing={3} marginRight="5%">
            {[
              { label: "Home", path: "/customer/" }, // ✅ Default Route
              { label: "About", path: "/customer/about" },
              { label: "Features", path: "/customer/features" },
              { label: "Services", path: "/customer/services" },
              { label: "Pricing", path: "/customer/pricing" },
              { label: "Contact", path: "/customer/contact" }
            ].map(({ label, path }) => (
              <Button
                key={label}
                component={NavLink}
                to={path}
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  color: "#1e1f23",
                  position: "relative",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    bottom: "-0.3rem",
                    left: 0,
                    width: "0%",
                    borderBottom: "0.1rem solid #535bf2",
                    transition: "all 0.3s linear"
                  },
                  "&:hover": {
                    color: "#535bf2",
                    "&::after": { width: "100%" }
                  },
                  "&.active": { color: "#535bf2", fontWeight: "bold" }
                }}
              >
                {label}
              </Button>
            ))}
          </Stack>
        </Toolbar>
      </AppBar>
    </>
  );
};

export default NavigationBar;

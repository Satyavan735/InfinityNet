/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { PageTitle } from "./ContentSections";
import {
  Avatar,
  Box,
  Card,
  Chip,
  CircularProgress,
  Divider,
  Grid2,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Typography,
  Alert
} from "@mui/material";

import { useAuth } from "../api/useAuth";
import { activePlanService } from "../api/api";
import {
  CheckCircle,
  Dns,
  Event,
  Home,
  LocalPostOffice,
  LocationOn,
  Person,
  Phone,
  Public
} from "@mui/icons-material";
const ActivePlan = () => {
  const { state } = useLocation();
  const connectionId = state?.connectionId;
  const [activePlan, setActivePlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const loadActivePlan = async () => {
      try {
        setLoading(true);
        const response = await activePlanService.getActivePlanByUserID(
          user.user_data.id
        );
        setActivePlan(response.data);
      } catch (err) {
        console.error("Error loading active plan:", err);
        setError(err.message || "Failed to load plan details");
      } finally {
        setLoading(false);
      }
    };

    loadActivePlan();
  }, [user.user_data.id]);

  if (loading) {
    return (
      <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  if (!activePlan) {
    return (
      <Box sx={{ p: 4 }}>
        <Alert severity="info">No active plan found</Alert>
      </Box>
    );
  }
  console.log(activePlan);
  return (
    <>
      <PageTitle
        title={"Active Plan"}
        desc={
          " Enjoy reliable connectivity, no hidden charges, and 24/7 customer support. Upgrade today and experience the fastest internet at the best price! 🚀"
        }
      />
      <Box sx={{ p: 2 }}>
        <Card
          sx={{
            mb: 4,
            p: 4,
            borderRadius: 3,
            maxWidth: "85vw",
            mt: 2,
            mx: "auto"
          }}
        >
          {/* Header Section */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              justifyContent: "space-between",
              mb: 2
            }}
          >
            <Box>
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
                {activePlan.planName}
              </Typography>
              <Typography variant="h6" color="primary" sx={{ fontWeight: 600 }}>
                {activePlan.planPrice}
              </Typography>
            </Box>
            <Chip
              label={activePlan.status}
              color={
                activePlan.status === "Pending"
                  ? "warning"
                  : activePlan.status === "Active"
                  ? "success"
                  : "error"
              }
              sx={{
                px: 2,
                py: 0.5,
                fontSize: "0.9rem",
                fontWeight: 600,
                textTransform: "capitalize"
              }}
            />
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Main Content Area */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {/* Connection, Customer, and Address Details Row */}
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                gap: 3
              }}
            >
              {/* Connection Details */}
              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="subtitle1"
                  gutterBottom
                  sx={{ fontWeight: 600 }}
                >
                  Connection Details
                </Typography>
                <Paper
                  elevation={0}
                  sx={{ borderRadius: 2, bgcolor: "background.paper" }}
                >
                  <List dense>
                    <ListItem sx={{ py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <Home fontSize="small" color="primary" />
                      </ListItemIcon>
                      <Box>
                        <Typography variant="body1">Connection ID</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {activePlan.connectionId}
                        </Typography>
                      </Box>
                    </ListItem>
                    <ListItem sx={{ py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <Dns fontSize="small" color="primary" />
                      </ListItemIcon>
                      <Box>
                        <Typography variant="body1">Invoice ID</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {activePlan.invoiceId}
                        </Typography>
                      </Box>
                    </ListItem>
                    <ListItem sx={{ py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <Event fontSize="small" color="primary" />
                      </ListItemIcon>
                      <Box>
                        <Typography variant="body1">Connection Date</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {new Date(
                            activePlan.connectionDate
                          ).toLocaleDateString()}
                        </Typography>
                      </Box>
                    </ListItem>
                  </List>
                </Paper>
              </Box>

              {/* Customer Details */}
              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="subtitle1"
                  gutterBottom
                  sx={{ fontWeight: 600 }}
                >
                  Customer Information
                </Typography>
                <Paper
                  elevation={0}
                  sx={{ borderRadius: 2, bgcolor: "background.paper" }}
                >
                  <List dense>
                    <ListItem sx={{ py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <Person fontSize="small" color="primary" />
                      </ListItemIcon>
                      <Box>
                        <Typography variant="body1">
                          {activePlan.customerName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {activePlan.email}
                        </Typography>
                      </Box>
                    </ListItem>
                    <ListItem sx={{ py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <Phone fontSize="small" color="primary" />
                      </ListItemIcon>
                      <Box>
                        <Typography variant="body1">Primary Phone</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {activePlan.phone}
                        </Typography>
                      </Box>
                    </ListItem>
                    <ListItem sx={{ py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <Phone fontSize="small" color="primary" />
                      </ListItemIcon>
                      <Box>
                        <Typography variant="body1">Alternate Phone</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {activePlan.alternateNumber}
                        </Typography>
                      </Box>
                    </ListItem>
                  </List>
                </Paper>
              </Box>

              {/* Address Details */}
              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="subtitle1"
                  gutterBottom
                  sx={{ fontWeight: 600 }}
                >
                  Address Information
                </Typography>
                <Paper
                  elevation={0}
                  sx={{
                    borderRadius: 2,
                    bgcolor: "background.paper",
                    height: "100%"
                  }}
                >
                  <List dense sx={{ py: 0, mt: 1 }}>
                    <ListItem sx={{ px: 0, py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <Home fontSize="small" color="primary" />
                      </ListItemIcon>
                      <Box>
                        <Typography variant="body1">
                          House No: 24, Floor: 4
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Near Om Classes, Wakad Dange Chowk
                        </Typography>
                      </Box>
                    </ListItem>
                    <ListItem sx={{ px: 0, py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <LocationOn fontSize="small" color="primary" />
                      </ListItemIcon>
                      <Box>
                        <Typography variant="body1">Pune, Pune</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Maharashtra
                        </Typography>
                      </Box>
                    </ListItem>
                    <ListItem sx={{ px: 0, py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <LocalPostOffice fontSize="small" color="primary" />
                      </ListItemIcon>
                      <Typography variant="body1">125478</Typography>
                    </ListItem>
                    <ListItem sx={{ px: 0, py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <Public fontSize="small" color="primary" />
                      </ListItemIcon>
                      <Typography variant="body1">India</Typography>
                    </ListItem>
                  </List>
                </Paper>
              </Box>
            </Box>

            {/* Plan Features */}
            <Box>
              <Typography
                variant="subtitle1"
                gutterBottom
                sx={{ fontWeight: 600 }}
              >
                Plan Features
              </Typography>
              <Paper
                elevation={0}
                sx={{ p: 2, borderRadius: 2, bgcolor: "background.paper" }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    flexWrap: "wrap",
                    gap: 2
                  }}
                >
                  {activePlan.planFeatures.map((feature, index) => (
                    <Box
                      key={index}
                      sx={{ width: { xs: "100%", sm: "calc(50% - 8px)" } }}
                    >
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
                      >
                        <CheckCircle color="primary" sx={{ fontSize: 18 }} />
                        <Typography variant="body2">{feature}</Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Paper>
            </Box>
          </Box>
        </Card>
        {activePlan.status === "Pending" && (
          <Box
            sx={{
              background:
                "linear-gradient(90deg, rgba(255,243,224,0.8) 0%, rgba(255,224,178,0.9) 50%, rgba(255,243,224,0.8) 100%)",
              color: "#E65100",
              p: 1.5,
              mb: 3,
              mx: "auto",
              maxWidth: "85vw",
              overflow: "hidden",
              borderRadius: "8px",
              borderLeft: "4px solid",
              borderColor: "#FF9800",
              boxShadow: "0 3px 10px rgba(255,152,0,0.2)",
              position: "relative",
              "&:before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
                animation: "shimmer 3s infinite",
                "@keyframes shimmer": {
                  "0%": { transform: "translateX(-100%)" },
                  "100%": { transform: "translateX(100%)" }
                }
              }
            }}
          >
            <Box
              sx={{
                display: "inline-block",
                whiteSpace: "nowrap",
                animation: "scroll 25s linear infinite",
                "@keyframes scroll": {
                  "0%": { transform: "translateX(100%)" },
                  "100%": { transform: "translateX(-100%)" }
                },
                "&:hover": {
                  animationPlayState: "paused"
                },
                position: "relative"
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1.5,
                  pr: 6,
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  textShadow: "0 1px 2px rgba(255,255,255,0.5)"
                }}
              >
                <CircularProgress
                  size={16}
                  thickness={5}
                  sx={{ color: "#FF6D00" }}
                />
                <span>
                  ⏳ Your internet connection is being processed. Our team is
                  working to establish your service.
                </span>
                <span style={{ color: "#FF6D00" }}>•</span>
                <span>This typically takes 24-48 hours after purchase.</span>
                <span style={{ color: "#FF6D00" }}>•</span>
                <span>Thank you for your patience!</span>
              </Typography>
            </Box>
          </Box>
        )}
      </Box>
    </>
  );
};

export default ActivePlan;

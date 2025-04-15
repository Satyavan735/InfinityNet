/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageTitle } from "./ContentSections";
import {
  Chip,
  CircularProgress,
  Typography,
  Alert,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Stack,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  Tooltip
} from "@mui/material";
import { useAuth } from "../api/useAuth";
import { activePlanService, networkConnectionService } from "../api/api";
import { CheckCircle, Event, Payment, Warning } from "@mui/icons-material";
import dayjs from "dayjs";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import WarningAmber from "@mui/icons-material/WarningAmber";
import ErrorOutline from "@mui/icons-material/ErrorOutline";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";

const PayBils = () => {
  const [activePlans, setActivePlans] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();

  const loadActivePlan = async () => {
    try {
      setLoading(true);
      const response = await activePlanService.getActivePlanByUserID(
        user.user_data.id
      );

      // Process plans to determine expiration status
      const processedPlans = await Promise.all(
        response.data.map(async (plan) => {
          const today = dayjs();
          const dueDate = dayjs(plan.dueDate);
          const daysRemaining = dueDate.diff(today, "day");

          // Determine plan status based on due date
          let status = plan.status;
          let needsStatusUpdate = false;

          if (daysRemaining <= 0 && status === "Active") {
            status = "Plan Expired";
            needsStatusUpdate = true;
          }

          // Update status in database if needed
          if (needsStatusUpdate) {
            try {
              await networkConnectionService.updateConnectionStatus(
                plan.connectionId,
                status
              );
            } catch (err) {
              console.error("Failed to update plan status:", err);
              // Keep original status if update fails
              status = plan.status;
            }
          }

          return {
            ...plan,
            status,
            daysRemaining
          };
        })
      );

      setActivePlans(processedPlans);
    } catch (err) {
      console.error("Error loading active plan:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadActivePlan();
  }, []);

  const handlePayBill = (planData) => {
    // Navigate to payment page or implement payment logic
    console.log("Pay bill for:", planData);
    // navigate("/customer/payment", { state: { plan: planData } });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "success";
      case "Inactive":
        return "error";
      case "Pending":
        return "warning";
      case "Plan Upgraded":
        return "info";
      case "Plan Expired":
        return "error";
      default:
        return "default";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Active":
        return <CheckCircleRoundedIcon />;
      case "Inactive":
        return <WarningAmber />;
      case "Pending":
        return <ErrorOutline />;
      case "Plan Upgraded":
        return <UpgradeIcon />;
      case "Plan Expired":
        return <HighlightOffIcon />;
      default:
        return null;
    }
  };

  const getExpirationMessage = (daysRemaining, status) => {
    if (status === "Plan Expired" || daysRemaining <= 0) {
      return "Plan expired! Please recharge";
    }
    if (daysRemaining <= 7) {
      return `Expires in ${daysRemaining} day${daysRemaining !== 1 ? "s" : ""}`;
    }
    return `Expires on ${dayjs()
      .add(daysRemaining, "day")
      .format("DD MMM YYYY")}`;
  };

  return (
    <>
      <PageTitle
        title={"Pay Bills"}
        desc={"Easily pay your pending recharge bills and stay connected"}
      />
      <Box sx={{ p: 2 }}>
        {loading ? (
          <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
            <CircularProgress />
          </Box>
        ) : !activePlans || activePlans.length === 0 ? (
          <Box sx={{ p: 4 }}>
            <Alert severity="info">No active plan found</Alert>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {activePlans.map((plan, index) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      transform: "translateY(-3px)",
                      boxShadow: 4
                    },
                    borderLeft: `4px solid ${
                      plan.status === "Plan Expired"
                        ? "#f44336"
                        : plan.status === "Active"
                        ? "#4caf50"
                        : plan.status === "Pending"
                        ? "#ff9800"
                        : "#f44336"
                    }`
                  }}
                  elevation={2}
                >
                  <CardContent sx={{ flexGrow: 1, pb: 0 }}>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography variant="h6" fontWeight="bold" noWrap>
                        {plan.planName}
                      </Typography>
                      <Chip
                        icon={getStatusIcon(plan.status)}
                        label={plan.status}
                        color={getStatusColor(plan.status)}
                        size="small"
                        variant="outlined"
                        sx={{ ml: 1 }}
                      />
                    </Stack>

                    <Typography variant="h5" color="primary" my={1}>
                      {plan.planPrice}
                    </Typography>

                    <Divider sx={{ my: 1 }} />

                    <Box sx={{ mb: 1 }}>
                      <Typography
                        variant="body2"
                        color={
                          plan.status === "Plan Expired"
                            ? "error"
                            : plan.daysRemaining <= 7
                            ? "warning.main"
                            : "text.secondary"
                        }
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          fontWeight:
                            plan.status === "Plan Expired" ||
                            plan.daysRemaining <= 7
                              ? 600
                              : "normal"
                        }}
                      >
                        {plan.status === "Plan Expired" && (
                          <Warning fontSize="small" sx={{ mr: 1 }} />
                        )}

                        {getExpirationMessage(plan.daysRemaining, plan.status)}
                      </Typography>
                    </Box>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      gutterBottom
                    >
                      <Event
                        fontSize="small"
                        sx={{ verticalAlign: "middle", mr: 1 }}
                      />
                      Connected on{" "}
                      {dayjs(plan.connectionDate).format("DD MMM YYYY")}
                    </Typography>

                    <List dense disablePadding sx={{ mt: 1 }}>
                      {plan.planFeatures.slice(0, 3).map((feature, idx) => (
                        <ListItem key={idx} sx={{ px: 0, py: 0.25 }}>
                          <ListItemIcon sx={{ minWidth: 30 }}>
                            <CheckCircle
                              color="primary"
                              sx={{ fontSize: 18 }}
                            />
                          </ListItemIcon>
                          <Typography variant="body2" noWrap>
                            {feature}
                          </Typography>
                        </ListItem>
                      ))}
                      {plan.planFeatures.length > 3 && (
                        <Typography variant="caption" color="text.secondary">
                          +{plan.planFeatures.length - 3} more features
                        </Typography>
                      )}
                    </List>
                  </CardContent>

                  <CardActions sx={{ p: 2, pt: 0 }}>
                    <Button
                      fullWidth
                      variant="contained"
                      color={
                        plan.status === "Plan Expired" ? "error" : "primary"
                      }
                      startIcon={<Payment />}
                      onClick={() => handlePayBill(plan)}
                      disabled={plan.status !== "Plan Expired"}
                      sx={{
                        fontWeight: "bold",
                        py: 1,
                        borderRadius: 1,
                        textTransform: "capitalize",
                        "&.Mui-disabled": {
                          backgroundColor: "primary.main",
                          color: "#fff",
                          opacity: 0.5 // optional: you can tweak this
                        }
                      }}
                    >
                      Recharge Now
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </>
  );
};

export default PayBils;

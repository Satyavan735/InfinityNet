/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { PageTitle } from "./ContentSections";
import {
  Box,
  Chip,
  CircularProgress,
  Typography,
  Alert,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Paper,
  Card,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  Tooltip,
  Button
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
import UpgradeIcon from "@mui/icons-material/Upgrade";
import dayjs from "dayjs";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  ErrorOutline,
  WarningAmber
} from "@mui/icons-material";
import { DataGrid } from "@mui/x-data-grid";
import CustomToolbarDataGrid, { PrimaryToolbar } from "./CustomToolbarDataGrid";

const ActivePlan = () => {
  const { state } = useLocation();
  const connectionId = state?.connectionId;
  const [activePlans, setActivePlans] = useState(null);
  const [currentActivePlan, setCurrentActivePlan] = useState(null);
  const [openDetails, setOpenDetails] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();

  const loadActivePlan = async () => {
    try {
      setLoading(true);
      const response = await activePlanService.getActivePlanByUserID(
        user.user_data.id
      );
      // Add serial numbers to each item
      const dataWithSerialNumbers = response.data.map((item, index) => ({
        ...item,
        srNo: index + 1, // 1-based indexing
        formattedConnectionDate: item.connectionDate
          ? dayjs(item.connectionDate).format("DD MMM YYYY")
          : "N/A"
      }));
      setActivePlans(dataWithSerialNumbers);
    } catch (err) {
      console.error("Error loading active plan:");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadActivePlan();
  }, []);
  const handleUpgradePlan = (planData) => {
    navigate("/customer/upgrade-plan", {
      state: {
        activePlan: planData
      }
    });
  };
  console.log(activePlans);

  const columns = [
    {
      field: "srNo",
      headerName: "Sr. No",
      width: 80,
      editable: false
    },
    {
      field: "invoiceId",
      headerName: "Invoice ID",
      width: 130,
      editable: false
    },
    {
      field: "connectionId",
      headerName: "Connection ID",
      width: 160,
      editable: false
    },
    {
      field: "customerName",
      headerName: "Customer Name",
      width: 200,
      editable: false
    },

    { field: "planName", headerName: "Plan Name", width: 160, editable: false },
    {
      field: "planPrice",
      headerName: "Plan Price",
      width: 140,
      editable: false
    },
    {
      field: "formattedConnectionDate",
      headerName: "Connection Date",
      width: 170,
      editable: false
    },
    {
      field: "status",
      headerName: "Status",
      width: 150,
      renderCell: (params) => {
        let icon;
        let color;

        switch (params.value) {
          case "Active":
            icon = <CheckCircleRoundedIcon />;
            color = "success";
            break;
          case "Inactive":
            icon = <WarningAmber />;
            color = "error";
            break;
          case "Pending":
            icon = <ErrorOutline />;
            color = "warning";
            break;
          case "Plan Upgraded":
            icon = <UpgradeIcon />;
            color = "info";
            break;
          case "Plan Expired":
            icon = <HighlightOffIcon />;
            color = "error";
            break;
          default:
            icon = null;
            color = "default";
        }

        return (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            width="100%"
            height="100%"
          >
            <Chip
              icon={icon}
              label={params.value}
              color={color}
              variant="outlined"
              size="small"
            />
          </Box>
        );
      }
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 240, // Increased width to accommodate new button
      renderCell: (params) => (
        <>
          <Tooltip title="View Details" arrow>
            <IconButton
              onClick={() => {
                setCurrentActivePlan(params.row);
                setOpenDetails(true); // New state for details dialog
              }}
              aria-label="view details"
            >
              <VisibilityIcon />
            </IconButton>
          </Tooltip>
          <Tooltip
            title={
              params.row.status === "Inactive"
                ? "Cannot upgrade inactive plan"
                : params.row.status === "Pending"
                ? "Cannot upgrade pending plan"
                : "Upgrade Plan"
            }
            arrow
          >
            <Box
              component="span"
              sx={{
                display: "inline-block",
                maxWidth: "100%", // Prevents overflow
                marginLeft: 2
              }}
            >
              <Button
                disabled={
                  params.row.status === "Inactive" ||
                  params.row.status === "Pending"
                }
                onClick={() => handleUpgradePlan(params.row)}
                aria-label="upgrade plan"
                color="primary"
                size="small"
                variant="contained"
                startIcon={<UpgradeIcon />}
                sx={{
                  ml: 1,
                  textTransform: "none",
                  whiteSpace: "nowrap", // Prevent text wrapping
                  minWidth: 120, // Optional: set a consistent button width
                  ...((params.row.status === "Inactive" ||
                    params.row.status === "Pending") && {
                    opacity: 0.7
                  })
                }}
              >
                Upgrade Plan
              </Button>
            </Box>
          </Tooltip>
        </>
      )
    }
  ];

  return (
    <>
      <PageTitle
        title={"Active Plan"}
        desc={
          " Enjoy reliable connectivity, no hidden charges, and 24/7 customer support. Upgrade today and experience the fastest internet at the best price! 🚀"
        }
      />
      <Box sx={{ p: 2 }}>
        {/* conditionaly render pricing or subscription form */}
        {loading ? (
          <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
            <CircularProgress />
          </Box>
        ) : !activePlans ? (
          <Box sx={{ p: 4 }}>
            <Alert severity="info">No active plan found</Alert>
          </Box>
        ) : (
          <>
            <Paper
              elevation={1}
              sx={{ p: 2, borderRadius: 2, bgcolor: "background.paper" }}
            >
              <DataGrid
                rows={activePlans}
                columns={columns}
                pageSize={10}
                rowsPerPageOptions={[10]}
                getRowId={(row) => row.id}
                autoHeight
                slots={{ toolbar: PrimaryToolbar }}
                pageSizeOptions={[10, 20, 50]}
                pagination
                localeText={{
                  noRowsLabel: "No active plans available"
                }}
                initialState={{
                  pagination: { paginationModel: { pageSize: 10 } }
                }}
                sx={{
                  maxHeight: "70vh", // Maximum height it can grow to
                  minHeight: "200px", // Minimum height when empty
                  // Remove extra padding/margin
                  "& .MuiDataGrid-footerContainer": {
                    padding: "0 !important"
                  },

                  // Fix pagination text (p tag inside)
                  "& .MuiTablePagination-root p": {
                    display: "flex",
                    alignItems: "center", // ✅ Vertically center the label
                    height: "100%", // Stretch to match container
                    marginTop: "auto", // Reset any odd alignment
                    marginBottom: "auto"
                  },
                  // 👇 Force remove margin-bottom from any toolbar container
                  "& .MuiDataGrid-toolbarContainer, .css-15qru3y": {
                    marginBottom: "5px !important",
                    paddingBottom: "0 !important"
                  }
                }}
              />
            </Paper>
            {/* Details Dialog */}
            <Dialog
              open={openDetails}
              onClose={() => setOpenDetails(false)}
              maxWidth="lg"
              fullWidth
              disableRestoreFocus
            >
              <DialogTitle
                sx={{
                  position: "relative",
                  borderBottom: "1px solid",
                  borderColor: "divider",
                  p: 1.5
                }}
              >
                <Typography variant="h6">Connection Details</Typography>
              </DialogTitle>
              <IconButton
                aria-label="close"
                onClick={() => setOpenDetails(false)}
                sx={{
                  position: "absolute",
                  right: 8,
                  top: 8,
                  color: (theme) => theme.palette.grey[500],
                  size: "small"
                }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
              <DialogContent sx={{ p: 1.5 }}>
                {currentActivePlan && (
                  <Card
                    sx={{
                      p: 1.5,
                      borderRadius: 0,
                      maxWidth: "90vw",
                      mx: "auto",
                      boxShadow: "none",
                      border: "none"
                    }}
                    variant="outlined"
                  >
                    {/* Header Section */}
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 1
                      }}
                    >
                      <Box>
                        <Typography
                          variant="h5"
                          gutterBottom
                          sx={{ fontWeight: 600, mb: 0.5 }}
                        >
                          {currentActivePlan.planName}
                        </Typography>
                        <Typography
                          variant="subtitle1"
                          color="primary"
                          sx={{ fontWeight: 500 }}
                        >
                          {currentActivePlan.planPrice}
                        </Typography>
                      </Box>
                      <Chip
                        label={currentActivePlan.status}
                        color={
                          currentActivePlan.status === "Pending"
                            ? "warning"
                            : currentActivePlan.status === "Active"
                            ? "success"
                            : currentActivePlan.status === "Plan Upgraded"
                            ? "info"
                            : "error"
                        }
                        size="small"
                        sx={{
                          px: 1,
                          py: 0.25,
                          fontSize: "0.8rem",
                          fontWeight: 500
                        }}
                      />
                    </Box>

                    <Divider sx={{ my: 1 }} />

                    {/* Main Content Area */}
                    <Box
                      sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                    >
                      {/* Connection, Customer, and Address Details Row */}
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: { xs: "column", md: "row" },
                          gap: 2
                        }}
                      >
                        {/* Connection Details */}
                        <Box sx={{ flex: 1 }}>
                          <Typography
                            variant="subtitle2"
                            gutterBottom
                            sx={{ fontWeight: 800, mb: 0.5 }}
                          >
                            Connection Details
                          </Typography>
                          <Paper
                            elevation={0}
                            sx={{
                              borderRadius: 1,
                              bgcolor: "background.paper",
                              p: 1
                            }}
                          >
                            <List dense disablePadding>
                              <ListItem sx={{ py: 0.25 }}>
                                <ListItemIcon sx={{ minWidth: 28 }}>
                                  <Home fontSize="small" color="primary" />
                                </ListItemIcon>
                                <Box>
                                  <Typography variant="body2">
                                    Connection ID
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    {currentActivePlan.connectionId}
                                  </Typography>
                                </Box>
                              </ListItem>
                              <ListItem sx={{ py: 0.25 }}>
                                <ListItemIcon sx={{ minWidth: 28 }}>
                                  <Dns fontSize="small" color="primary" />
                                </ListItemIcon>
                                <Box>
                                  <Typography variant="body2">
                                    Invoice ID
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    {currentActivePlan.invoiceId}
                                  </Typography>
                                </Box>
                              </ListItem>
                              <ListItem sx={{ py: 0.25 }}>
                                <ListItemIcon sx={{ minWidth: 28 }}>
                                  <Event fontSize="small" color="primary" />
                                </ListItemIcon>
                                <Box>
                                  <Typography variant="body2">
                                    Connection Date
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    {new Date(
                                      currentActivePlan.connectionDate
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
                            variant="subtitle2"
                            gutterBottom
                            sx={{ fontWeight: 800, mb: 0.5 }}
                          >
                            Customer Information
                          </Typography>
                          <Paper
                            elevation={0}
                            sx={{
                              borderRadius: 1,
                              bgcolor: "background.paper",
                              p: 1
                            }}
                          >
                            <List dense disablePadding>
                              <ListItem sx={{ py: 0.25 }}>
                                <ListItemIcon sx={{ minWidth: 28 }}>
                                  <Person fontSize="small" color="primary" />
                                </ListItemIcon>
                                <Box>
                                  <Typography variant="body2">
                                    {currentActivePlan.customerName}
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    {currentActivePlan.email}
                                  </Typography>
                                </Box>
                              </ListItem>
                              <ListItem sx={{ py: 0.25 }}>
                                <ListItemIcon sx={{ minWidth: 28 }}>
                                  <Phone fontSize="small" color="primary" />
                                </ListItemIcon>
                                <Box>
                                  <Typography variant="body2">
                                    Primary Phone
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    {currentActivePlan.phone}
                                  </Typography>
                                </Box>
                              </ListItem>
                              <ListItem sx={{ py: 0.25 }}>
                                <ListItemIcon sx={{ minWidth: 28 }}>
                                  <Phone fontSize="small" color="primary" />
                                </ListItemIcon>
                                <Box>
                                  <Typography variant="body2">
                                    Alternate Phone
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    {currentActivePlan.alternateNumber}
                                  </Typography>
                                </Box>
                              </ListItem>
                            </List>
                          </Paper>
                        </Box>

                        {/* Address Details */}
                        <Box sx={{ flex: 1 }}>
                          <Typography
                            variant="subtitle2"
                            gutterBottom
                            sx={{ fontWeight: 800, mb: 0.5 }}
                          >
                            Address Information
                          </Typography>
                          <Paper
                            elevation={0}
                            sx={{
                              borderRadius: 1,
                              bgcolor: "background.paper",
                              p: 1
                            }}
                          >
                            <List dense disablePadding sx={{ py: 0 }}>
                              <ListItem sx={{ px: 0, py: 0.25 }}>
                                <ListItemIcon sx={{ minWidth: 28 }}>
                                  <Home fontSize="small" color="primary" />
                                </ListItemIcon>
                                <Box>
                                  <Typography variant="body2">
                                    House No: {currentActivePlan.houseNo},
                                    Floor: {currentActivePlan.floor}
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    {currentActivePlan.address}
                                  </Typography>
                                </Box>
                              </ListItem>
                              <ListItem sx={{ px: 0, py: 0.25 }}>
                                <ListItemIcon sx={{ minWidth: 28 }}>
                                  <LocationOn
                                    fontSize="small"
                                    color="primary"
                                  />
                                </ListItemIcon>
                                <Box>
                                  <Typography variant="body2">
                                    {currentActivePlan.city},{" "}
                                    {currentActivePlan.state}
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    {currentActivePlan.country}
                                  </Typography>
                                </Box>
                              </ListItem>
                              <ListItem sx={{ px: 0, py: 0.25 }}>
                                <ListItemIcon sx={{ minWidth: 28 }}>
                                  <LocalPostOffice
                                    fontSize="small"
                                    color="primary"
                                  />
                                </ListItemIcon>
                                <Typography variant="body2">
                                  {currentActivePlan.zip}
                                </Typography>
                              </ListItem>
                            </List>
                          </Paper>
                        </Box>
                      </Box>

                      {/* Plan Features */}
                      <Box>
                        <Typography
                          variant="subtitle2"
                          gutterBottom
                          sx={{ fontWeight: 800, mb: 0.5 }}
                        >
                          Plan Features
                        </Typography>
                        <Paper
                          elevation={0}
                          sx={{
                            p: 1,
                            borderRadius: 1,
                            bgcolor: "background.paper"
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "row",
                              flexWrap: "wrap",
                              gap: 1
                            }}
                          >
                            {currentActivePlan.planFeatures.map(
                              (feature, index) => (
                                <Box
                                  key={index}
                                  sx={{
                                    width: { xs: "100%", sm: "calc(50% - 4px)" }
                                  }}
                                >
                                  <Box
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 1
                                    }}
                                  >
                                    <CheckCircle
                                      color="primary"
                                      sx={{ fontSize: 16 }}
                                    />
                                    <Typography
                                      variant="body2"
                                      sx={{ fontSize: "0.875rem" }}
                                    >
                                      {feature}
                                    </Typography>
                                  </Box>
                                </Box>
                              )
                            )}
                          </Box>
                        </Paper>
                      </Box>
                    </Box>

                    {/* Pending Status Banner */}
                    {currentActivePlan.status === "Pending" && (
                      <Box
                        sx={{
                          background:
                            "linear-gradient(90deg, rgba(255,243,224,0.8) 0%, rgba(255,224,178,0.9) 50%, rgba(255,243,224,0.8) 100%)",
                          color: "#E65100",
                          p: 1,
                          mt: 1,
                          mx: "auto",
                          maxWidth: "60vw",
                          borderRadius: "6px",
                          borderLeft: "3px solid",
                          borderColor: "#FF9800",
                          boxShadow: "0 2px 8px rgba(255,152,0,0.2)",
                          position: "relative",
                          overflow: "hidden"
                        }}
                      >
                        <Box
                          sx={{
                            display: "inline-block",
                            whiteSpace: "nowrap",
                            animation: "scroll 15s linear infinite",
                            "@keyframes scroll": {
                              "0%": { transform: "translateX(100%)" },
                              "100%": { transform: "translateX(-100%)" }
                            },
                            "&:hover": {
                              animationPlayState: "paused"
                            }
                          }}
                        >
                          <Box
                            sx={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 1,
                              pr: 2
                            }}
                          >
                            <CircularProgress
                              size={14}
                              thickness={5}
                              sx={{ color: "#FF6D00", flexShrink: 0 }}
                            />
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 500,
                                fontSize: "0.8rem",
                                textShadow: "0 1px 2px rgba(255,255,255,0.5)"
                              }}
                            >
                              ⏳ Your internet connection is being processed.
                              Our team is working to establish your service. •
                              This typically takes 24-48 hours after purchase. •
                              Thank you for your patience!
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    )}
                  </Card>
                )}
              </DialogContent>
            </Dialog>
          </>
        )}
      </Box>
    </>
  );
};

export default ActivePlan;

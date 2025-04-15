/* eslint-disable react-hooks/exhaustive-deps */

import React, { useEffect, useRef, useState } from "react";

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
import { billingService } from "../api/api";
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
import PrintIcon from "@mui/icons-material/Print";
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  ErrorOutline,
  WarningAmber
} from "@mui/icons-material";
import { DataGrid } from "@mui/x-data-grid";
import { PrimaryToolbar } from "./CustomToolbarDataGrid";
import { jsPDF } from "jspdf";
const CustomerInvoice = () => {
  const { user } = useAuth();
  const [Invoices, setInvoices] = useState([]);
  const [currentInvoice, setCurrentInvoice] = useState(null);
  const [openDetails, setOpenDetails] = useState(false);
  const [loading, setLoading] = useState(true);
  const printRef = useRef();
  console.log(currentInvoice);
  const loadInvoices = async () => {
    try {
      setLoading(true);
      const response = await billingService.getAllBillingDetailsByUserID(
        user.user_data.id
      );
      // Add serial numbers to each item
      const dataWithSerialNumbers = response.data.map((item, index) => ({
        ...item,
        srNo: index + 1 // 1-based indexing
      }));
      setInvoices(dataWithSerialNumbers);
    } catch (error) {
      console.error("Error loading Invoices:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadInvoices();
  }, []);

  const generatePDF = () => {
    if (!currentInvoice) return;

    const doc = new jsPDF();
    // Convert amounts to numbers
    const amount = parseFloat(currentInvoice.amount);
    const securityDeposit = parseFloat(currentInvoice.securityDeposit) || 0;
    const total = amount + securityDeposit;
    // Set document properties
    doc.setProperties({
      title: `Invoice ${currentInvoice.invoiceId}`,
      subject: "Invoice",
      author: "InfinityNet"
    });

    // Add logo or header
    doc.setFontSize(20);
    doc.setTextColor(40, 40, 40);
    doc.text("INVOICE", 105, 20, { align: "center" });

    // Invoice info section
    doc.setFontSize(12);
    doc.text(`Invoice #: ${currentInvoice.invoiceId}`, 15, 35);
    doc.text(
      `Date: ${new Date(currentInvoice.paymentDate).toLocaleDateString()}`,
      15,
      42
    );
    doc.text(`Status: ${currentInvoice.status}`, 15, 49);

    // Payment info
    doc.text(
      `Payment ID: ${currentInvoice.razorpayPaymentId || "N/A"}`,
      15,
      56
    );
    doc.text(`Order ID: ${currentInvoice.razorpayOrderId || "N/A"}`, 15, 63);

    // Customer info section
    doc.setFontSize(14);
    doc.text("BILLED TO", 15, 80);
    doc.setFontSize(12);
    doc.text(currentInvoice.customerName, 15, 87);
    doc.text(currentInvoice.customerEmail, 15, 94);
    doc.text(currentInvoice.billingAddress, 15, 101);

    // Add line separator
    doc.setDrawColor(200, 200, 200);
    doc.line(15, 110, 195, 110);

    // Invoice items table header
    doc.setFontSize(12);
    doc.setTextColor(255, 255, 255);
    doc.setFillColor(70, 130, 180);
    doc.rect(15, 115, 180, 10, "F");
    doc.text("Description", 20, 121);
    doc.text("Amount", 160, 121, { align: "right" });

    // Invoice items
    doc.setTextColor(0, 0, 0);
    doc.text(`Plan: ${currentInvoice.planName}`, 20, 133);
    doc.text(`Rs.${currentInvoice.amount}`, 160, 133, { align: "right" });

    if (currentInvoice.securityDeposit) {
      doc.text("Security Deposit", 20, 143);
      doc.text(`Rs.${currentInvoice.securityDeposit}`, 160, 143, {
        align: "right"
      });
    }

    // Total amount
    doc.setFontSize(14);
    doc.setFont(undefined, "bold");
    doc.text("Total Amount", 20, 160);
    doc.text(`Rs.${total}`, 160, 160, { align: "right" });
    doc.setFont(undefined, "normal");

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(
      "Thank you for choosing Infinity Net as your trusted connectivity partner!",
      105,
      275,
      {
        align: "center",
        maxWidth: 180
      }
    );
    doc.text("Terms & Conditions apply", 105, 285, { align: "center" });

    // Save the PDF
    doc.save(`invoice_${currentInvoice.invoiceId}.pdf`);
  };
  const columns = [
    {
      field: "srNo",
      headerName: "Sr. No",
      width: 80,
      editable: false
    },
    { field: "invoiceId", headerName: "Invoice ID", width: 120 },
    { field: "customerName", headerName: "Customer Name", width: 180 },
    { field: "customerEmail", headerName: "Customer Email", width: 200 },
    { field: "planName", headerName: "Plan", width: 130 },
    { field: "amount", headerName: "Amount", width: 110 },

    {
      field: "paymentDate",
      headerName: "Payment Date",
      width: 130,
      valueFormatter: (params) => dayjs(params.value).format("DD MMM YYYY")
    },
    {
      field: "dueDate",
      headerName: "Due Date",
      width: 130,
      valueFormatter: (params) => dayjs(params.value).format("DD MMM YYYY")
    },
    {
      field: "status", // assuming your DB returns this field
      headerName: "Payment Status",
      width: 160,
      renderCell: (params) => {
        const status = params.row.status; // get status from row

        let chipColor;
        switch (status.toLowerCase()) {
          case "paid":
            chipColor = "success";
            break;
          case "pending":
            chipColor = "warning";
            break;
          case "failed":
            chipColor = "error";
            break;
          default:
            chipColor = "default";
        }

        return (
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <Chip
              label={status}
              color={chipColor}
              size="small"
              sx={{
                fontWeight: 500,
                textTransform: "capitalize"
              }}
            />
          </Box>
        );
      }
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 180, // Increased width to accommodate new button
      renderCell: (params) => (
        <>
          <Tooltip title="View Details">
            <IconButton
              onClick={() => {
                setCurrentInvoice(params.row);
                setOpenDetails(true);
              }}
              aria-label="view details"
            >
              <VisibilityIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Print Invoice">
            <IconButton
              onClick={() => {
                setCurrentInvoice(params.row);
                setTimeout(() => generatePDF(), 100);
              }}
            >
              <PrintIcon />
            </IconButton>
          </Tooltip>
        </>
      )
    }
  ];

  return (
    <>
      <PageTitle
        title={"Customer Invoice"}
        desc={
          " Review payment details, internet plan, and security deposit information"
        }
      />
      <Box sx={{ p: 2 }}>
        {/* conditionaly render pricing or subscription form */}
        {loading ? (
          <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
            <CircularProgress />
          </Box>
        ) : Invoices.length === 0 ? (
          <Alert severity="info">No Invoice found</Alert>
        ) : (
          <>
            <Paper
              elevation={1}
              sx={{ p: 2, borderRadius: 2, bgcolor: "background.paper" }}
            >
              <DataGrid
                rows={Invoices}
                columns={columns}
                pageSize={10}
                rowsPerPageOptions={[10]}
                getRowId={(row) => row.id}
                autoHeight
                slots={{ toolbar: PrimaryToolbar }}
                pageSizeOptions={[10, 20, 50]}
                pagination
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
              maxWidth="md"
              fullWidth
              disableRestoreFocus
              slotProps={{
                sx: {
                  borderRadius: 2,
                  boxShadow: 3
                }
              }}
            >
              <Card sx={{ p: 0 }}>
                <DialogTitle
                  sx={{
                    p: 3,
                    position: "relative",
                    borderBottom: "1px solid",
                    borderColor: "divider"
                  }}
                >
                  <Typography
                    variant="h5"
                    component="div"
                    sx={{ fontWeight: 600 }}
                  >
                    Invoice Details
                  </Typography>

                  <IconButton
                    aria-label="close"
                    onClick={() => setOpenDetails(false)}
                    sx={{
                      position: "absolute",
                      right: 16,
                      top: 16,
                      color: "text.secondary"
                    }}
                  >
                    <CloseIcon />
                  </IconButton>
                </DialogTitle>

                <DialogContent sx={{ p: 2 }}>
                  <Box>
                    {currentInvoice && (
                      <Box
                        ref={printRef}
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 2,
                          mt: 1
                        }}
                      >
                        {/* Header Info */}
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: { xs: "column", sm: "row" },
                            justifyContent: "space-between",
                            alignItems: { xs: "flex-start", sm: "center" },
                            gap: 1.5,
                            p: 1.5,
                            backgroundColor: "#f9f9f9",
                            borderRadius: 2
                          }}
                        >
                          <Box>
                            <Typography variant="subtitle1" fontWeight={600}>
                              Invoice ID: {currentInvoice.invoiceId}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Payment ID: {currentInvoice.razorpayPaymentId}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Order ID: {currentInvoice.razorpayOrderId}
                            </Typography>
                          </Box>
                          <Chip
                            label={currentInvoice.status}
                            color={
                              currentInvoice.status.toLowerCase() === "paid"
                                ? "success"
                                : currentInvoice.status.toLowerCase() ===
                                  "pending"
                                ? "warning"
                                : "error"
                            }
                            size="small"
                            sx={{
                              fontWeight: 500,
                              textTransform: "capitalize"
                            }}
                          />
                        </Box>

                        {/* Payment Info */}
                        <Box
                          sx={{
                            display: "grid",
                            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                            gap: 1.5,
                            p: 1.5,
                            backgroundColor: "#fff",
                            border: "1px solid #eee",
                            borderRadius: 2
                          }}
                        >
                          <Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Amount
                            </Typography>
                            <Typography variant="body2">
                              ₹{currentInvoice.amount}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Currency
                            </Typography>
                            <Typography variant="body2">
                              {currentInvoice.currency}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Payment Date
                            </Typography>
                            <Typography variant="body2">
                              {new Date(
                                currentInvoice.paymentDate
                              ).toLocaleString()}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Due Date
                            </Typography>
                            <Typography variant="body2">
                              {new Date(
                                currentInvoice.dueDate
                              ).toLocaleDateString()}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Security Deposit
                            </Typography>
                            <Typography variant="body2">
                              ₹{currentInvoice.securityDeposit}
                            </Typography>
                          </Box>
                        </Box>

                        {/* Customer Info */}
                        <Box
                          sx={{
                            p: 1.5,
                            backgroundColor: "#f5f5f5",
                            borderRadius: 2
                          }}
                        >
                          <Typography variant="subtitle1" mb={0.5}>
                            Customer Details
                          </Typography>
                          <Typography variant="body2">
                            <strong>Name:</strong> {currentInvoice.customerName}
                          </Typography>
                          <Typography variant="body2">
                            <strong>Email:</strong>{" "}
                            {currentInvoice.customerEmail}
                          </Typography>
                          <Typography variant="body2">
                            <strong>Address:</strong>{" "}
                            {currentInvoice.billingAddress}
                          </Typography>
                        </Box>

                        {/* Plan Info */}
                        <Box
                          sx={{
                            p: 1.5,
                            backgroundColor: "#fff",
                            borderRadius: 2,
                            border: "1px dashed #ccc",
                            mb: 2
                          }}
                        >
                          <Typography variant="subtitle1">
                            Plan: {currentInvoice.planName}
                          </Typography>
                        </Box>
                      </Box>
                    )}
                  </Box>
                </DialogContent>
              </Card>
            </Dialog>
          </>
        )}
      </Box>
    </>
  );
};

export default CustomerInvoice;

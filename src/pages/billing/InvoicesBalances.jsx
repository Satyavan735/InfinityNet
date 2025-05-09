import {
  Box,
  Button,
  Card,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Typography
} from "@mui/material";
import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import { billingService } from "../../api/api";
import { Delete, Edit } from "@mui/icons-material";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import { DataGrid } from "@mui/x-data-grid";
import PackageForm from "../settings/config/PackageForm";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CustomToolbarDataGrid from "../../components/CustomToolbarDataGrid";
import dayjs from "dayjs";
const InvoicesBalances = () => {
  const [Invoices, setInvoices] = useState([]);
  const [currentInvoice, setCurrentInvoice] = useState(null);
  const [openDetails, setOpenDetails] = useState(false);

  const loadInvoices = async () => {
    try {
      const response = await billingService.getAllBillingDetails();
      const sortedData = response.data.sort(
        (a, b) => new Date(b.date) - new Date(a.date) // Optional: sort by date descending
      );

      const dataWithSerialNumbers = sortedData.map((item, index) => ({
        ...item,
        srNo: index + 1,
        formattedPaymentDate: item.paymentDate
          ? dayjs(item.paymentDate).format("DD MMM YYYY")
          : "N/A",
        formattedDueDate: item.dueDate
          ? dayjs(item.dueDate).format("DD MMM YYYY")
          : "N/A"
      }));

      setInvoices(dataWithSerialNumbers);
    } catch (error) {
      console.error("Error loading Invoices:", error);
    }
  };
  useEffect(() => {
    loadInvoices();
  }, []);
  const handleDelete = async (invoice_id) => {
    try {
      await billingService.deleteInvoice(invoice_id);
      loadInvoices();
    } catch (error) {
      console.error("Error in deleting Invoice", error);
    }
  };

  const columns = [
    { field: "invoiceId", headerName: "Invoice ID" },
    { field: "customerName", headerName: "Customer Name", width: 160 },
    { field: "customerEmail", headerName: "Customer Email", width: 160 },
    { field: "planName", headerName: "Plan" },
    { field: "amount", headerName: "Amount" },

    {
      field: "formattedPaymentDate",
      headerName: "Payment Date"
      // valueFormatter: (params) =>
      //   dayjs(params.value).format("DD MMM YYYY, hh:mm A")
    },
    {
      field: "formattedDueDate",
      headerName: "Due Date"
      // valueFormatter: (params) =>
      //   dayjs(params.value).format("DD MMM YYYY, hh:mm A")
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
          <IconButton
            onClick={() => {
              setCurrentInvoice(params.row);
              setOpenDetails(true); // New state for details dialog
            }}
            aria-label="view details"
          >
            <VisibilityIcon />
          </IconButton>

          <IconButton
            onClick={() => handleDelete(params.row.invoiceId)}
            aria-label="delete"
          >
            <Delete />
          </IconButton>
        </>
      )
    }
  ];
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Invoices Balances"
          subtitle="Track, Manage, and Review Your Invoice Status"
        />
      </Box>
      <div style={{ height: 600, width: "100%" }}>
        <DataGrid
          rows={Invoices}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[10]}
          getRowId={(row) => row.id}
          autoHeight
          slots={{ toolbar: CustomToolbarDataGrid }}
          pageSizeOptions={[10, 20, 50]}
          pagination
          initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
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
            }
          }}
        />

        {/* View Details Dialog */}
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
              <Typography variant="h5" component="div" sx={{ fontWeight: 600 }}>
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

            <DialogContent sx={{ p: 3 }}>
              {currentInvoice && (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    mt: 2
                  }}
                >
                  {/* Header Info */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: { xs: "column", sm: "row" },
                      justifyContent: "space-between",
                      alignItems: { xs: "flex-start", sm: "center" },
                      gap: 2,
                      p: 2,
                      backgroundColor: "#f9f9f9",
                      borderRadius: 2
                    }}
                  >
                    <Box>
                      <Typography variant="h6" fontWeight={600}>
                        Invoice ID: {currentInvoice.invoiceId}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Payment ID: {currentInvoice.razorpayPaymentId}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Order ID: {currentInvoice.razorpayOrderId}
                      </Typography>
                    </Box>
                    <Chip
                      label={currentInvoice.status}
                      color={
                        currentInvoice.status.toLowerCase() === "paid"
                          ? "success"
                          : currentInvoice.status.toLowerCase() === "pending"
                          ? "warning"
                          : "error"
                      }
                      sx={{ fontWeight: 500, textTransform: "capitalize" }}
                    />
                  </Box>

                  {/* Payment Info */}
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                      gap: 2,
                      p: 2,
                      backgroundColor: "#fff",
                      border: "1px solid #eee",
                      borderRadius: 2
                    }}
                  >
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        Amount
                      </Typography>
                      <Typography variant="h6">
                        ₹{currentInvoice.amount}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        Currency
                      </Typography>
                      <Typography variant="h6">
                        {currentInvoice.currency}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        Payment Date
                      </Typography>
                      <Typography variant="body1">
                        {new Date(currentInvoice.paymentDate).toLocaleString()}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        Due Date
                      </Typography>
                      <Typography variant="body1">
                        {new Date(currentInvoice.dueDate).toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Customer Info */}
                  <Box
                    sx={{
                      p: 2,
                      backgroundColor: "#f5f5f5",
                      borderRadius: 2
                    }}
                  >
                    <Typography variant="h6" mb={1}>
                      Customer Details
                    </Typography>
                    <Typography variant="body1">
                      <strong>Name:</strong> {currentInvoice.customerName}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Email:</strong> {currentInvoice.customerEmail}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Address:</strong> {currentInvoice.billingAddress}
                    </Typography>
                  </Box>

                  {/* Plan Info */}
                  <Box
                    sx={{
                      p: 2,
                      backgroundColor: "#fff",
                      borderRadius: 2,
                      border: "1px dashed #ccc"
                    }}
                  >
                    <Typography variant="h6" gutterBottom>
                      Plan: {currentInvoice.planName}
                    </Typography>
                  </Box>
                </Box>
              )}
            </DialogContent>
          </Card>
        </Dialog>
      </div>
    </Box>
  );
};

export default InvoicesBalances;

import {
  Box,
  Card,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography
} from "@mui/material";
import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import { rechargeService } from "../../api/api";
import { DataGrid } from "@mui/x-data-grid";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CustomToolbarDataGrid from "../../components/CustomToolbarDataGrid";
import dayjs from "dayjs";

const RechargeHistory = () => {
  const [recharges, setRecharges] = useState([]);
  const [currentRecharge, setCurrentRecharge] = useState(null);
  const [openDetails, setOpenDetails] = useState(false);

  useEffect(() => {
    loadRecharges();
  }, []);

  const loadRecharges = async () => {
    try {
      const response = await rechargeService.getAllRechargeHistory();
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

      setRecharges(dataWithSerialNumbers);
    } catch (error) {
      console.error("Error loading recharge history:", error);
    }
  };

  const columns = [
    { field: "invoiceId", headerName: "Invoice ID", width: 100 },
    { field: "connectionId", headerName: "Connection ID", width: 100 },
    { field: "customerName", headerName: "Customer Name", width: 130 },
    { field: "planName", headerName: "Plan", width: 120 },
    { field: "amount", headerName: "Amount", width: 120 },
    { field: "currency", headerName: "Currency", width: 100 },
    {
      field: "formattedPaymentDate",
      headerName: "Payment Date",
      width: 150
      // valueFormatter: (params) =>
      //   dayjs(params.value).format("DD MMM YYYY, hh:mm A")
    },
    {
      field: "formattedDueDate",
      headerName: "Due Date",
      width: 150
      // valueFormatter: (params) =>
      //   dayjs(params.value).format("DD MMM YYYY, hh:mm A")
    },
    {
      field: "status",
      headerName: "Payment Status",
      width: 120,
      renderCell: (params) => {
        const status = params.row.status.toLowerCase();
        let chipColor =
          status === "paid"
            ? "success"
            : status === "pending"
            ? "warning"
            : "error";

        return (
          <Chip
            label={params.row.status}
            color={chipColor}
            size="small"
            sx={{ fontWeight: 500, textTransform: "capitalize" }}
          />
        );
      }
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 100,
      renderCell: (params) => (
        <IconButton
          onClick={() => {
            setCurrentRecharge(params.row);
            setOpenDetails(true);
          }}
          aria-label="view details"
        >
          <VisibilityIcon />
        </IconButton>
      )
    }
  ];

  return (
    <Box m="10px">
      <Header
        title="Recharge History"
        subtitle="View all customer recharge records"
      />
      <Box style={{ height: 600, width: "100%" }}>
        <DataGrid
          rows={recharges}
          columns={columns}
          pageSizeOptions={[5, 10, 20, 50]}
          pagination
          initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
          autoHeight
          slots={{ toolbar: CustomToolbarDataGrid }}
          getRowId={(row) => row.id} // ✅ only needed if your ID is custom-named, which yours is
          sx={{
            maxHeight: "70vh",
            minHeight: "400px",
            "& .MuiDataGrid-footerContainer": {
              padding: "0 !important"
            },
            "& .MuiTablePagination-root p": {
              display: "flex",
              alignItems: "center",
              height: "100%",
              marginTop: "auto",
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
        >
          <Card>
            <DialogTitle
              sx={{ p: 3, borderBottom: "1px solid", borderColor: "divider" }}
            >
              <Typography variant="h5" fontWeight={600}>
                Recharge Details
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
              {currentRecharge && (
                <Box display="flex" flexDirection="column" gap={3}>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    p={2}
                    bgcolor="#f9f9f9"
                    borderRadius={2}
                  >
                    <Box>
                      <Typography variant="h6">
                        Invoice ID: {currentRecharge.invoiceId}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Payment ID: {currentRecharge.razorpayPaymentId}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Order ID: {currentRecharge.razorpayOrderId}
                      </Typography>
                    </Box>
                    <Chip
                      label={currentRecharge.status}
                      color={
                        currentRecharge.status.toLowerCase() === "paid"
                          ? "success"
                          : currentRecharge.status.toLowerCase() === "pending"
                          ? "warning"
                          : "error"
                      }
                      sx={{ fontWeight: 500, textTransform: "capitalize" }}
                    />
                  </Box>

                  <Box
                    display="grid"
                    gridTemplateColumns={{ xs: "1fr", sm: "1fr 1fr" }}
                    gap={2}
                    p={2}
                    bgcolor="#fff"
                    border="1px solid #eee"
                    borderRadius={2}
                  >
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        Amount
                      </Typography>
                      <Typography variant="h6">
                        ₹{currentRecharge.amount}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        Currency
                      </Typography>
                      <Typography variant="h6">
                        {currentRecharge.currency}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        Payment Date
                      </Typography>
                      <Typography>
                        {new Date(currentRecharge.paymentDate).toLocaleString()}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        Due Date
                      </Typography>
                      <Typography>
                        {new Date(currentRecharge.dueDate).toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Box>

                  <Box p={2} bgcolor="#f5f5f5" borderRadius={2}>
                    <Typography variant="h6" mb={1}>
                      Customer Details
                    </Typography>
                    <Typography>
                      <strong>Name:</strong> {currentRecharge.customerName}
                    </Typography>
                  </Box>

                  <Box
                    p={2}
                    bgcolor="#fff"
                    border="1px dashed #ccc"
                    borderRadius={2}
                  >
                    <Typography variant="h6">
                      Plan: {currentRecharge.planName}
                    </Typography>
                  </Box>
                </Box>
              )}
            </DialogContent>
          </Card>
        </Dialog>
      </Box>
    </Box>
  );
};

export default RechargeHistory;

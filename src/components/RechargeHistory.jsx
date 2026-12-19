/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import {
  Alert,
  Box,
  Chip,
  CircularProgress,
  Divider,
  Paper,
  Typography
} from "@mui/material";
import React, { useEffect, useState } from "react";
import Header from "./Header";
import { PageTitle } from "./ContentSections";
import { DataGrid } from "@mui/x-data-grid";
import { useAuth } from "../api/useAuth";
import { issueService, rechargeService } from "../api/api";
import dayjs from "dayjs";
import { PrimaryToolbar } from "./CustomToolbarDataGrid";

const RechargeHistory = () => {
  const [recharges, setRecharges] = useState(null);

  const [loading, setLoading] = useState(true);

  const { user } = useAuth();
  const loadRecharge = async () => {
    try {
      setLoading(true);
      const response = await rechargeService.getAllRechargeHistoryByUserID(
        user.user_data.id
      );
      // Sort recharge history by paymentDate in descending order (most recent first)
      const sortedData = response.data.sort(
        (a, b) => new Date(b.paymentDate) - new Date(a.paymentDate)
      );
      // Add serial numbers after sorting
      const dataWithSerialNumbers = sortedData.map((item, index) => ({
        ...item,
        srNo: index + 1, // 1-based indexing
        formattedPaymentDate: item.paymentDate
          ? dayjs(item.paymentDate).format("DD MMM YYYY")
          : "N/A",
        formattedDueDate: item.dueDate
          ? dayjs(item.dueDate).format("DD MMM YYYY")
          : "N/A"
      }));

      setRecharges(dataWithSerialNumbers);
    } catch (err) {
      console.error("Error loading active plan:");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadRecharge();
  }, []);

  const columns = [
    {
      field: "srNo",
      headerName: "Sr. No",
      width: 80,
      editable: false
    },
    { field: "invoiceId", headerName: "Invoice ID", width: 150 },
    { field: "connectionId", headerName: "Connection ID", width: 150 },
    { field: "planName", headerName: "Plan Name", width: 180 },
    {
      field: "amount",
      headerName: "Amount (INR)",
      width: 150
    },
    {
      field: "formattedPaymentDate",
      headerName: "Payment Date",
      width: 170
      // valueFormatter: (params) =>
      //   dayjs(params.value).format("DD MMM YYYY, hh:mm A")
    },
    {
      field: "formattedDueDate",
      headerName: "Due Date",
      width: 170
      // valueFormatter: (params) =>
      //   dayjs(params.value).format("DD MMM YYYY, hh:mm A")
    },
    {
      field: "status",
      headerName: "Status",
      width: 150,
      renderCell: (params) => {
        const status = params.value?.toLowerCase(); // safety + normalization
        let color, label;

        switch (status) {
          case "paid":
            color = "success";
            label = "Paid";
            break;
          case "pending":
            color = "warning";
            label = "Pending";
            break;
          default:
            color = "error";
            label = status
              ? status.charAt(0).toUpperCase() + status.slice(1)
              : "Unknown";
        }

        return (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            width="100%"
            height="100%"
          >
            <Chip label={label} color={color} variant="outlined" size="small" />
          </Box>
        );
      }
    }
  ];

  return (
    <>
      <PageTitle
        title={"Recharge History"}
        desc={"Review all your previous recharges and payment details"}
      />
      {loading ? (
        <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
          <CircularProgress />
        </Box>
      ) : !recharges ? (
        <Box sx={{ p: 4 }}>
          <Alert severity="info">No Recharge History Found</Alert>
        </Box>
      ) : (
        <section id="contact" className="contact section section-padding">
          <div className="container" data-aos="fade-up" data-aos-delay="100">
            <div className="row gy-4">
              <div className="col-lg-12">
                <Paper elevation={1} sx={{ p: 2, height: "100%" }}>
                  <Typography
                    variant="h6"
                    gutterBottom
                    sx={{ fontWeight: "bold", color: "primary.main" }}
                  >
                    Recharge History
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Box sx={{ width: "100%" }}>
                    <DataGrid
                      rows={recharges}
                      columns={columns}
                      disableSelectionOnClick
                      autoHeight
                      slots={{ toolbar: PrimaryToolbar }}
                      localeText={{
                        noRowsLabel: "No Recharge History Available"
                      }}
                      pageSizeOptions={[10, 20, 50]}
                      pagination
                      initialState={{
                        pagination: { paginationModel: { pageSize: 10 } }
                      }}
                      sx={{
                        maxHeight: "70vh", // Maximum height it can grow to
                        minHeight: "400px", // Minimum height when empty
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
                  </Box>
                </Paper>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default RechargeHistory;

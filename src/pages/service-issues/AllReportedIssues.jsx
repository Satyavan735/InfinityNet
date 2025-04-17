/* eslint-disable no-unused-vars */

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

import { DataGrid } from "@mui/x-data-grid";
import dayjs from "dayjs";
import CustomToolbarDataGrid from "../../components/CustomToolbarDataGrid";
import { issueService } from "../../api/api";
import { useAuth } from "../../api/useAuth";
import Header from "../../components/Header";

const AllReportedIssues = () => {
  const [issues, setIssues] = useState(null);

  const [loading, setLoading] = useState(true);

  const { user } = useAuth();
  const loadIssue = async () => {
    try {
      setLoading(true);
      const response = await issueService.getAllIssue();
      // Sort issues by date in descending order (most recent first)
      const sortedData = response.data.sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );

      // Add serial numbers after sorting
      const dataWithSerialNumbers = sortedData.map((item, index) => ({
        ...item,
        srNo: index + 1 // 1-based indexing
      }));

      setIssues(dataWithSerialNumbers);
    } catch (err) {
      console.error("Error loading active plan:");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadIssue();
  }, []);

  const columns = [
    {
      field: "srNo",
      headerName: "Sr. No",
      width: 80,
      editable: false
    },
    { field: "connectionId", headerName: "Connection ID", width: 130 },
    { field: "customerName", headerName: "Customer Name", width: 150 },
    { field: "issue", headerName: "Connectivity Issue", width: 350 },
    {
      field: "date",
      headerName: "Date",
      width: 120,
      valueFormatter: (params) => dayjs(params.value).format("DD MMM YYYY"),
      editable: false
    },
    {
      field: "status",
      headerName: "Resolution Status",
      width: 160,
      renderCell: (params) => {
        const status = params.row.status; // get status from row

        let chipColor;
        switch (status.toLowerCase()) {
          case "resolved":
            chipColor = "success";
            break;
          case "in progress":
            chipColor = "warning";
            break;
          case "pending":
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
    { field: "staff", headerName: "Staff Allocated", width: 180 }
  ];

  return (
    <>
      <Box m="10px">
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Header
            title="All Reported Issues"
            subtitle="Welcome to your All Reported Issues"
          />
        </Box>
        <div style={{ height: 600, width: "100%" }}>
          <DataGrid
            rows={issues}
            columns={columns}
            pageSize={10}
            rowsPerPageOptions={[10]}
            getRowId={(row) => row.id}
            autoHeight
            slots={{ toolbar: CustomToolbarDataGrid }}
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
              }
            }}
          />
        </div>
      </Box>
    </>
  );
};

export default AllReportedIssues;

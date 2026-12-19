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
import { issueService } from "../api/api";
import dayjs from "dayjs";
import { PrimaryToolbar } from "./CustomToolbarDataGrid";

const TrackStatus = () => {
  const [issues, setIssues] = useState(null);

  const [loading, setLoading] = useState(true);

  const { user } = useAuth();
  const loadIssue = async () => {
    try {
      setLoading(true);
      const response = await issueService.getAllIssueByUserID(
        user.user_data.id
      );
      // Sort issues by date in descending order (most recent first)
      const sortedData = response.data.sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );

      // Add serial numbers after sorting
      const dataWithSerialNumbers = sortedData.map((item, index) => ({
        ...item,
        srNo: index + 1, // 1-based indexing
        formattedDate: item.date
          ? dayjs(item.date).format("DD MMM YYYY")
          : "N/A"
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
    { field: "connectionId", headerName: "Connection ID", width: 200 },
    { field: "issue", headerName: "Connectivity Issue", width: 450 },
    {
      field: "formattedDate",
      headerName: "Date",
      width: 170,
      // valueFormatter: (params) => dayjs(params.value).format("DD MMM YYYY"),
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
    }
  ];

  return (
    <>
      <PageTitle
        title={"Track Issue Status"}
        desc={
          "Monitor the progress and resolution status of your reported issues"
        }
      />
      {loading ? (
        <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
          <CircularProgress />
        </Box>
      ) : !issues ? (
        <Box sx={{ p: 4 }}>
          <Alert severity="info">No Issue Found</Alert>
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
                    Recent Reported Issues
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Box sx={{ height: "500px", width: "100%" }}>
                    <DataGrid
                      rows={issues}
                      columns={columns}
                      pageSizeOptions={[10, 20, 50]}
                      pagination
                      initialState={{
                        pagination: { paginationModel: { pageSize: 10 } }
                      }}
                      autoHeight
                      disableSelectionOnClick
                      slots={{ toolbar: PrimaryToolbar }}
                      sx={{
                        maxHeight: "70vh", // Maximum height it can grow to
                        overflowY: "auto",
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

export default TrackStatus;

import { Box } from "@mui/material";

import React, { useEffect, useState } from "react";

import { DataGrid } from "@mui/x-data-grid";

import { serverService } from "../../api/api";
import CustomToolbarDataGrid from "../../components/CustomToolbarDataGrid";
import Header from "../../components/Header";
const Live = () => {
  const [server, setServer] = useState([]);

  useEffect(() => {
    loadServerDetails();
  }, []);

  const loadServerDetails = async () => {
    try {
      const response = await serverService.getAllServers();
      // Add serial numbers to each item
      const dataWithSerialNumbers = response.data.map((item, index) => ({
        ...item,
        srNo: index + 1 // 1-based indexing
      }));
      setServer(dataWithSerialNumbers);
    } catch (error) {
      console.error("Error loading server:", error);
    }
  };

  const columns = [
    {
      field: "srNo",
      headerName: "Sr. No",
      width: 80
    },
    { field: "ipaddress", headerName: "IP Address", width: 130 },
    { field: "hostname", headerName: "Hostname", width: 180 },
    {
      field: "status",
      headerName: "Status",
      width: 100
    },
    { field: "serverType", headerName: "Server Type", width: 130 },
    { field: "service", headerName: "Service", width: 150 },
    { field: "mac", headerName: "MAC", width: 160 }
    // { field: "uptime", headerName: "Uptime", width: 250 },
    // { field: "username", headerName: "Username", width: 250 },
    // { field: "password", headerName: "Password", width: 250 },
  ];
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Live"
          subtitle="Monitor and manage real-time configurations and performance of your live servers."
        />
      </Box>
      <div style={{ height: 600, width: "100%" }}>
        <DataGrid
          rows={server}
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
      </div>
    </Box>
  );
};

export default Live;

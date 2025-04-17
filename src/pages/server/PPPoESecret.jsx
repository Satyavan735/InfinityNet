import { Box } from "@mui/material";

import React, { useEffect, useState } from "react";

import { DataGrid } from "@mui/x-data-grid";

import { serverService } from "../../api/api";
import CustomToolbarDataGrid from "../../components/CustomToolbarDataGrid";
import Header from "../../components/Header";
const getRandomDateTime = () => {
  const start = new Date(2023, 0, 1);
  const end = new Date();
  const randomDate = new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  );
  return randomDate.toLocaleString(); // You can use .toISOString() if preferred
};

const PPPoESecret = () => {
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
        srNo: index + 1, // 1-based indexing
        lastloggedout: item.lastloggedout || getRandomDateTime()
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
    { field: "hostname", headerName: "Hostname", width: 130 },
    { field: "serverType", headerName: "Server Type", width: 120 },
    { field: "service", headerName: "Service", width: 120 },
    { field: "uptime", headerName: "Uptime", width: 120 },
    { field: "username", headerName: "Username", width: 120 },
    { field: "password", headerName: "Password", width: 160 },
    { field: "lastloggedout", headerName: "Last Logged Out", width: 180 }
  ];
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="PPPoESecret"
          subtitle="Manage PPPoE credentials and ensure secure access to your network services."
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

export default PPPoESecret;

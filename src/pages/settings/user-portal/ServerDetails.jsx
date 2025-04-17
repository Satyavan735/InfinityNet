import {
  Box,
  Button,
  Card,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Grid2,
  IconButton,
  Typography
} from "@mui/material";
import { Delete, Edit, ErrorOutline, WarningAmber } from "@mui/icons-material";
import React, { useEffect, useState } from "react";

import AddServerForm from "./AddServerForm";
import CloseIcon from "@mui/icons-material/Close";
import CustomToolbarDataGrid from "../../../components/CustomToolbarDataGrid";
import { DataGrid } from "@mui/x-data-grid";
import Header from "../../../components/Header";
import { serverService } from "../../../api/api";
import { toast } from "react-toastify";
import VisibilityIcon from "@mui/icons-material/Visibility";
const ServerDetails = () => {
  const [server, setServer] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [currentServer, setCurrentServer] = useState({});
  const [openDetails, setOpenDetails] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [serverToDelete, setServerToDelete] = useState(null);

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

  const handleDeleteClick = async (income) => {
    setServerToDelete(income);
    setOpenDeleteDialog(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await serverService.deleteServer(serverToDelete.id);
      toast.success("Server deleted successfully!", {
        position: "bottom-right",
        autoClose: 2000
      });
      loadServerDetails();
    } catch (error) {
      toast.error("Failed to delete Server", {
        position: "bottom-right",
        autoClose: 2000
      });
      console.error("Error deleting Server:", error);
    } finally {
      setOpenDeleteDialog(false);
      setServerToDelete(null);
    }
  };

  const handleFormSuccess = () => {
    setOpenForm(false);
    loadServerDetails();
  };

  const columns = [
    {
      field: "srNo",
      headerName: "Sr. No",
      width: 80
    },
    { field: "ipaddress", headerName: "IP Address", width: 200 },
    { field: "hostname", headerName: "Hostname", width: 250 },
    {
      field: "status",
      headerName: "Status",
      width: 180
    },
    { field: "serverType", headerName: "Server Type", width: 250 },
    // { field: "service", headerName: "Service", width: 250 },
    // { field: "mac", headerName: "MAC", width: 250 },
    // { field: "uptime", headerName: "Uptime", width: 250 },
    // { field: "username", headerName: "Username", width: 250 },
    // { field: "password", headerName: "Password", width: 250 },
    {
      field: "actions",
      headerName: "Actions",
      width: 180, // Increased width to accommodate new button
      renderCell: (params) => (
        <>
          <IconButton
            onClick={() => {
              setCurrentServer(params.row);
              setOpenDetails(true); // New state for details dialog
            }}
            aria-label="view details"
          >
            <VisibilityIcon />
          </IconButton>
          <IconButton
            onClick={() => {
              setCurrentServer(params?.row);
              setOpenForm(true);
            }}
            aria-label="edit"
          >
            <Edit />
          </IconButton>
          <IconButton
            onClick={() => handleDeleteClick(params.row)}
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
          title="Server Details"
          subtitle="Review and manage your network server configurations and credentials."
        />
      </Box>
      <div style={{ height: 600, width: "100%" }}>
        <Button
          variant="contained"
          onClick={() => {
            setCurrentServer({});
            setOpenForm(true);
          }}
          style={{ marginBottom: 16 }}
        >
          Add New Server
        </Button>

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

        <Dialog
          open={openForm}
          onClose={() => setOpenForm(false)}
          maxWidth="md"
          fullWidth
          disableRestoreFocus
        >
          <DialogTitle>
            {currentServer ? "Edit Details" : "Add New Server"}
          </DialogTitle>
          <IconButton
            aria-label="close"
            onClick={() => setOpenForm(false)}
            sx={(theme) => ({
              position: "absolute",
              right: 8,
              top: 8,
              color: theme.palette.grey[500]
            })}
          >
            <CloseIcon />
          </IconButton>
          <Divider orientation="horizontal" />
          <DialogContent>
            <AddServerForm
              serverToEdit={currentServer}
              onSuccess={handleFormSuccess}
            />
          </DialogContent>
        </Dialog>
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
                Server Details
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
              {/* Server Info */}
              {currentServer && (
                <Box
                  sx={{
                    p: 2,
                    backgroundColor: "#f0f7ff",
                    borderRadius: 2,
                    border: "1px solid #cce0ff",
                    mt: 2
                  }}
                >
                  <Typography variant="h6" gutterBottom>
                    Server Details
                  </Typography>
                  <Grid2 container spacing={2}>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        IP Address
                      </Typography>
                      <Typography variant="h6">
                        {currentServer?.ipaddress ?? ""}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Hostname
                      </Typography>
                      <Typography variant="h6">
                        {currentServer?.hostname ?? ""}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Alias
                      </Typography>
                      <Typography variant="body1">
                        {currentServer?.alias || ""}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Status
                      </Typography>
                      <Typography variant="body1">
                        {currentServer?.status || ""}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Service
                      </Typography>
                      <Typography variant="h6">
                        {currentServer?.service || ""}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        MAC
                      </Typography>
                      <Typography variant="h6">
                        {currentServer?.mac || ""}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Uptime
                      </Typography>
                      <Typography variant="h6">
                        {currentServer?.uptime || ""}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Username
                      </Typography>
                      <Typography variant="h6">
                        {currentServer?.username || ""}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Password
                      </Typography>
                      <Typography variant="h6">
                        {currentServer?.password || ""}
                      </Typography>
                    </Grid2>
                  </Grid2>
                </Box>
              )}
            </DialogContent>
          </Card>
        </Dialog>
        {/* Delete Confirmation Dialog */}
        <Dialog
          open={openDeleteDialog}
          onClose={() => setOpenDeleteDialog(false)}
          slotProps={{
            paper: {
              sx: {
                borderRadius: 3,
                minWidth: 400,
                boxShadow: "0px 4px 20px rgba(0,0,0,0.1)"
              }
            }
          }}
        >
          <Box
            sx={{
              bgcolor: "error.light",
              color: "error.contrastText",
              p: 2,
              borderTopLeftRadius: 3,
              borderTopRightRadius: 3,
              display: "flex",
              alignItems: "center"
            }}
          >
            <ErrorOutline sx={{ mr: 1.5, fontSize: 28 }} />
            <DialogTitle sx={{ color: "inherit", p: 0, fontSize: "1.25rem" }}>
              Confirm Deletion
            </DialogTitle>
          </Box>

          <DialogContent sx={{ p: 3 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                mb: 2
              }}
            >
              <WarningAmber color="warning" sx={{ mr: 1.5, fontSize: 40 }} />
              <DialogContentText
                sx={{ color: "text.primary", fontSize: "1rem" }}
              >
                This action cannot be undone. You're about to permanently
                delete:
              </DialogContentText>
            </Box>

            <Box
              sx={{
                bgcolor: "background.paper",
                p: 2,
                borderRadius: 1,
                borderLeft: "4px solid",
                borderColor: "error.main",
                mb: 2
              }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                Server Details
              </Typography>
              <Grid2 container spacing={2}>
                <Grid2 item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    IP Address
                  </Typography>
                  <Typography variant="h6">
                    {currentServer.ipaddress ?? ""}
                  </Typography>
                </Grid2>
                <Grid2 item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Hostname
                  </Typography>
                  <Typography variant="h6">
                    {currentServer.hostname ?? ""}
                  </Typography>
                </Grid2>
                <Grid2 item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Alias
                  </Typography>
                  <Typography variant="body1">
                    {currentServer.alias ?? ""}
                  </Typography>
                </Grid2>
                <Grid2 item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Status
                  </Typography>
                  <Typography variant="body1">
                    {currentServer.status ?? ""}
                  </Typography>
                </Grid2>
                <Grid2 item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Service
                  </Typography>
                  <Typography variant="h6">
                    {currentServer.service || ""}
                  </Typography>
                </Grid2>
                <Grid2 item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    MAC
                  </Typography>
                  <Typography variant="h6">
                    {currentServer.mac || ""}
                  </Typography>
                </Grid2>
              </Grid2>
            </Box>
          </DialogContent>

          <DialogActions sx={{ p: 2, borderTop: 1, borderColor: "divider" }}>
            <Button
              onClick={() => setOpenDeleteDialog(false)}
              variant="outlined"
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1,
                textTransform: "none",
                "&:hover": {
                  bgcolor: "action.hover"
                }
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmDelete}
              variant="contained"
              color="error"
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1,
                textTransform: "none",
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "error.dark",
                  boxShadow: "none"
                }
              }}
              startIcon={<Delete />}
            >
              Delete Permanently
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    </Box>
  );
};

export default ServerDetails;

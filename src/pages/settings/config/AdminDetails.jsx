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
  Paper,
  Typography
} from "@mui/material";
import { Delete, Edit, ErrorOutline, WarningAmber } from "@mui/icons-material";
import React, { useEffect, useState } from "react";

import AddAdminForm from "./AddAdminForm";
import AddCompanyForm from "./AddCompanyForm";
import CloseIcon from "@mui/icons-material/Close";
import CustomToolbarDataGrid from "../../../components/CustomToolbarDataGrid";
import { DataGrid } from "@mui/x-data-grid";
import Header from "../../../components/Header";
import { adminService } from "../../../api/api";
import { toast } from "react-toastify";

const AdminDetails = () => {
  const [admin, setAdmin] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [currentAdmin, setCurrentAdmin] = useState({});
  const [openDetails, setOpenDetails] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [adminToDelete, setAdminToDelete] = useState(null);

  useEffect(() => {
    loadAdminDetails();
  }, []);

  const loadAdminDetails = async () => {
    try {
      const response = await adminService.getAllAdmins();
      // Add serial numbers to each item
      const dataWithSerialNumbers = response.data.map((item, index) => ({
        ...item,
        srNo: index + 1 // 1-based indexing
      }));
      setAdmin(dataWithSerialNumbers);
    } catch (error) {
      console.error("Error loading admins:", error);
    }
  };

  const handleDeleteClick = async (admin) => {
    setAdminToDelete(admin);
    setOpenDeleteDialog(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await adminService.deleteAdmin(adminToDelete.id);
      toast.success("Admin deleted successfully!", {
        position: "bottom-right",
        autoClose: 2000
      });
      loadAdminDetails();
    } catch (error) {
      toast.error("Failed to delete admin", {
        position: "bottom-right",
        autoClose: 2000
      });
      console.error("Error deleting admin:", error);
    } finally {
      setOpenDeleteDialog(false);
      setAdminToDelete(null);
    }
  };

  const handleFormSuccess = () => {
    setOpenForm(false);
    loadAdminDetails();
  };

  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Admin Details"
          subtitle="Add and manage all the admin details"
        />
      </Box>
      <div style={{ height: 600, width: "100%" }}>
        <Button
          variant="contained"
          onClick={() => {
            setCurrentAdmin({});
            setOpenForm(true);
          }}
          style={{ marginBottom: 16 }}
        >
          Add New Admin
        </Button>

        <Grid2 container spacing={2}>
          {admin.map((adminData) => (
            <Grid2 key={adminData.id}>
              <Paper
                elevation={3}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5
                }}
              >
                <Box display="flex" alignItems="center" gap={2}>
                  <img
                    alt="admin-profile"
                    width="80px"
                    height="80px"
                    src={`https://bootdey.com/img/Content/avatar/avatar7.png`}
                    style={{
                      borderRadius: "50%",
                      marginBottom: 8
                    }}
                  />

                  <Box>
                    <Typography variant="h4">{adminData.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {adminData.email}
                    </Typography>
                  </Box>
                </Box>

                <Box display="flex" gap={1} justifyContent="flex-end">
                  <IconButton
                    onClick={() => {
                      setCurrentAdmin(adminData);
                      setOpenForm(true);
                    }}
                    aria-label="edit"
                    color="primary"
                  >
                    <Edit />
                  </IconButton>
                  <IconButton
                    onClick={() => handleDeleteClick(adminData)}
                    aria-label="delete"
                    color="error"
                  >
                    <Delete />
                  </IconButton>
                </Box>
              </Paper>
            </Grid2>
          ))}
        </Grid2>

        <Dialog
          open={openForm}
          onClose={() => setOpenForm(false)}
          maxWidth="md"
          fullWidth
          disableRestoreFocus
        >
          <DialogTitle>
            {currentAdmin.id ? "Edit Details" : "Add New Admin"}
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
            <AddAdminForm
              adminToEdit={currentAdmin}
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
                Admin Details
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
              {/* Admin Info */}
              {currentAdmin && (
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
                    Admin Details
                  </Typography>
                  <Grid2 container spacing={2}>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Name
                      </Typography>
                      <Typography variant="h6">
                        {currentAdmin?.name ?? ""}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        E-Mail ID
                      </Typography>
                      <Typography variant="h6">
                        {currentAdmin?.email ?? ""}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Password
                      </Typography>
                      <Typography variant="body1">
                        {currentAdmin?.password ?? ""}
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

export default AdminDetails;

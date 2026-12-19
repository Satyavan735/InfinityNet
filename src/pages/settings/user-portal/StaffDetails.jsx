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

import AddStaffForm from "./AddStaffForm";
import CloseIcon from "@mui/icons-material/Close";
import CustomToolbarDataGrid from "../../../components/CustomToolbarDataGrid";
import { DataGrid } from "@mui/x-data-grid";
import Header from "../../../components/Header";
import { staffService } from "../../../api/api";
import { toast } from "react-toastify";

const StaffDetails = () => {
  const [staff, setStaff] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [currentStaff, setCurrentStaff] = useState({});
  const [openDetails, setOpenDetails] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [staffToDelete, setStaffToDelete] = useState(null);

  useEffect(() => {
    loadStaffDetails();
  }, []);

  const loadStaffDetails = async () => {
    try {
      const response = await staffService.getAllStaff();
      // Add serial numbers to each item
      const dataWithSerialNumbers = response.data.map((item, index) => ({
        ...item,
        srNo: index + 1 // 1-based indexing
      }));
      setStaff(dataWithSerialNumbers);
    } catch (error) {
      console.error("Error loading staff:", error);
    }
  };

  const handleDeleteClick = async (staff) => {
    setStaffToDelete(staff);
    setOpenDeleteDialog(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await staffService.deleteStaff(staffToDelete.id);
      toast.success("Income deleted successfully!", {
        position: "bottom-right",
        autoClose: 2000
      });
      loadStaffDetails();
    } catch (error) {
      toast.error("Failed to delete staff", {
        position: "bottom-right",
        autoClose: 2000
      });
      console.error("Error deleting staff:", error);
    } finally {
      setOpenDeleteDialog(false);
      setStaffToDelete(null);
    }
  };

  const handleFormSuccess = () => {
    setOpenForm(false);
    loadStaffDetails();
  };

  const columns = [
    {
      field: "srNo",
      headerName: "Sr. No",
      width: 80
    },
    { field: "name", headerName: "Name", width: 200 },
    { field: "email", headerName: "E-Mail ID", width: 250 },
    {
      field: "username",
      headerName: "Username",
      width: 180
    },
    { field: "phone", headerName: "Contact", width: 250 },
    {
      field: "actions",
      headerName: "Actions",
      width: 180, // Increased width to accommodate new button
      renderCell: (params) => (
        <>
          <IconButton
            onClick={() => {
              setCurrentStaff(params?.row);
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
          title="Staff Details"
          subtitle="Add and manage all the staff details"
        />
      </Box>
      <div style={{ height: 600, width: "100%" }}>
        <Button
          variant="contained"
          onClick={() => {
            setCurrentStaff(null);
            setOpenForm(true);
          }}
          style={{ marginBottom: 16 }}
        >
          Add New Staff
        </Button>

        <DataGrid
          rows={staff}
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
            {currentStaff ? "Edit Details" : "Add New Staff"}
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
            <AddStaffForm
              staffToEdit={currentStaff}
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
                Staff Details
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
              {/* Income Info */}
              {currentStaff && (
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
                    Staff Details
                  </Typography>
                  <Grid2 container spacing={2}>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Name
                      </Typography>
                      <Typography variant="h6">
                        {currentStaff.name ?? ""}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        E-Mail ID
                      </Typography>
                      <Typography variant="h6">
                        {currentStaff.email ?? ""}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Username
                      </Typography>
                      <Typography variant="body1">
                        {currentStaff.username ?? ""}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Contact No:
                      </Typography>
                      <Typography variant="body1">
                        {currentStaff.phone ?? ""}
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
                Staff Details
              </Typography>
              <Grid2 container spacing={1}>
                <Grid2 item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Name:
                  </Typography>
                  <Typography variant="body1">
                    {staffToDelete?.name ?? ""}
                  </Typography>
                </Grid2>
                <Grid2 item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    E-Mail:
                  </Typography>
                  <Typography variant="body1">
                    {staffToDelete?.email ?? ""}
                  </Typography>
                </Grid2>
                <Grid2 item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Username:
                  </Typography>
                  <Typography variant="body1">
                    {staffToDelete?.username ?? ""}
                  </Typography>
                </Grid2>
                <Grid2 item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Contact No:
                  </Typography>
                  <Typography variant="body1">
                    {staffToDelete?.phone ?? ""}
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

export default StaffDetails;

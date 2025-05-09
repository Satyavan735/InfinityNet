/* eslint-disable no-unused-vars */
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
import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { staffInvoiceService, staffService } from "../../api/api";
import { Delete, Edit, ErrorOutline, WarningAmber } from "@mui/icons-material";
import {
  DataGrid,
  GridToolbar,
  GridToolbarQuickFilter
} from "@mui/x-data-grid";
import PackageForm from "../settings/config/PackageForm";
import IncomeForm from "./IncomeForm";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import CustomToolbarDataGrid from "../../components/CustomToolbarDataGrid";
import StaffInvoiceForm from "./StaffInvoiceForm";

const StaffInvoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [currentInvoice, setCurrentInvoice] = useState(null);
  const [staff, setStaff] = useState([]);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [invoiceToDelete, setInvoiceToDelete] = useState(null);
  const loadStaffDetails = async () => {
    try {
      const response = await staffService.getAllStaff();

      setStaff(response.data);
    } catch (error) {
      console.error("Error loading staff:", error);
    }
  };
  const loadIncomes = async () => {
    try {
      const response = await staffInvoiceService.getAllStaffInvoice();
      // Add serial numbers to each item
      const dataWithSerialNumbers = response.data.map((item, index) => ({
        ...item,
        srNo: index + 1, // 1-based indexing
        formattedDate: item.date
          ? dayjs(item.date).format("DD MMM YYYY")
          : "N/A"
      }));
      setInvoices(dataWithSerialNumbers);
    } catch (error) {
      console.error("Error loading invoice:", error);
    }
  };
  useEffect(() => {
    loadIncomes();
    loadStaffDetails();
  }, []);
  const handleDeleteClick = async (invoice) => {
    setInvoiceToDelete(invoice);
    setOpenDeleteDialog(true);
  };
  const handleConfirmDelete = async () => {
    try {
      await staffInvoiceService.deleteStaffInvoice(invoiceToDelete.id);
      toast.success("Invoice deleted successfully!", {
        position: "bottom-right",
        autoClose: 2000
      });
      loadIncomes();
    } catch (error) {
      toast.error("Failed to delete invoice", {
        position: "bottom-right",
        autoClose: 2000
      });
      console.error("Error deleting invoice:", error);
    } finally {
      setOpenDeleteDialog(false);
      setInvoiceToDelete(null);
    }
  };
  const handleFormSuccess = () => {
    setOpenForm(false);
    loadIncomes();
  };

  const columns = [
    {
      field: "srNo",
      headerName: "Sr. No",
      width: 80
    },
    { field: "invoiceId", headerName: "Invoice ID" },

    { field: "staffname", headerName: "Staff Name", width: 160 },
    { field: "amount", headerName: "Amount" },

    {
      field: "formattedDate",
      headerName: "Payment Date"
      //valueFormatter: (params) => dayjs(params.value).format("DD MMM YYYY")
    },
    {
      field: "paymentStatus", // assuming your DB returns this field
      headerName: "Payment Status",
      width: 160,
      renderCell: (params) => {
        const status = params.row.paymentStatus; // get status from row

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
          title="Staff Invoices"
          subtitle="Manage and Track All Staff Billing Records"
        />
      </Box>
      <div style={{ height: 600, width: "100%" }}>
        <Button
          variant="contained"
          onClick={() => {
            setCurrentInvoice(null);
            setOpenForm(true);
          }}
          style={{ marginBottom: 16 }}
        >
          Add New Invoice
        </Button>

        <DataGrid
          rows={invoices}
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
            {currentInvoice ? "Edit Invoice" : "Create New Invoice"}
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
            <StaffInvoiceForm
              invoiceToEdit={currentInvoice}
              onSuccess={handleFormSuccess}
            />
          </DialogContent>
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

export default StaffInvoices;

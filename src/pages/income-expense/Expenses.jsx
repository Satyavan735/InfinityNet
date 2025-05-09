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
import { expenseService } from "../../api/api";
import { Delete, Edit, ErrorOutline, WarningAmber } from "@mui/icons-material";
import { DataGrid } from "@mui/x-data-grid";
import PackageForm from "../settings/config/PackageForm";
import IncomeForm from "./IncomeForm";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import ExpenseForm from "./ExpenseForm";
import CustomToolbarDataGrid from "../../components/CustomToolbarDataGrid";

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [currentExpense, setCurrentExpense] = useState(null);
  const [openDetails, setOpenDetails] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [expenseToDelete, setExpenseToDelete] = useState(null);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    try {
      const response = await expenseService.getAllExpense();
      // Add serial numbers to each item
      const dataWithSerialNumbers = response.data.map((item, index) => ({
        ...item,
        srNo: index + 1, // 1-based indexing
        formattedDate: item.date
          ? dayjs(item.date).format("DD MMM YYYY")
          : "N/A"
      }));
      setExpenses(dataWithSerialNumbers);
    } catch (error) {
      console.error("Error loading expenses:", error);
    }
  };
  const handleDeleteClick = async (income) => {
    setExpenseToDelete(income);
    setOpenDeleteDialog(true);
  };
  const handleConfirmDelete = async () => {
    try {
      await expenseService.deleteExpense(expenseToDelete.id);
      toast.success("Expense deleted successfully!", {
        position: "bottom-right",
        autoClose: 2000
      });
      loadExpenses();
    } catch (error) {
      toast.error("Failed to delete expense", {
        position: "bottom-right",
        autoClose: 2000
      });
      console.error("Error deleting expense:", error);
    } finally {
      setOpenDeleteDialog(false);
      setExpenseToDelete(null);
    }
  };
  const handleFormSuccess = () => {
    setOpenForm(false);
    loadExpenses();
  };

  const columns = [
    {
      field: "srNo",
      headerName: "Sr. No",
      width: 80
    },
    { field: "amount", headerName: "Amount", width: 200 },
    { field: "type_of_expense", headerName: "Type of Expense", width: 250 },
    {
      field: "formattedDate",
      headerName: "Date",
      width: 180
      //valueFormatter: (params) => dayjs(params.value).format("DD MMM YYYY")
    },
    { field: "created_by", headerName: "Created By", width: 250 },
    {
      field: "actions",
      headerName: "Actions",
      width: 180, // Increased width to accommodate new button
      renderCell: (params) => (
        <>
          <IconButton
            onClick={() => {
              setCurrentExpense(params.row);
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
          title="Expenses"
          subtitle="Monitor and control outgoing costs to keep your budget on track"
        />
      </Box>
      <div style={{ height: 600, width: "100%" }}>
        <Button
          variant="contained"
          onClick={() => {
            setCurrentExpense(null);
            setOpenForm(true);
          }}
          style={{ marginBottom: 16 }}
        >
          Add New Expense
        </Button>

        <DataGrid
          rows={expenses}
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
            {currentExpense ? "Edit Expense" : "Create New Expense"}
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
            <ExpenseForm
              expenseToEdit={currentExpense}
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
                Expense Details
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
              {currentExpense && (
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
                    Expense Details
                  </Typography>
                  <Grid2 container spacing={2}>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Amount
                      </Typography>
                      <Typography variant="h6">
                        ₹{currentExpense.amount}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Type of Expense
                      </Typography>
                      <Typography variant="h6">
                        {currentExpense.type_of_income}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Date
                      </Typography>
                      <Typography variant="body1">
                        {new Date(currentExpense.date).toLocaleDateString()}
                      </Typography>
                    </Grid2>
                    <Grid2 item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Created By
                      </Typography>
                      <Typography variant="body1">
                        {currentExpense.created_by}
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
                Expense Details
              </Typography>
              <Grid2 container spacing={1}>
                <Grid2 item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Amount:
                  </Typography>
                  <Typography variant="body1">
                    ₹{expenseToDelete?.amount}
                  </Typography>
                </Grid2>
                <Grid2 item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Type:
                  </Typography>
                  <Typography variant="body1">
                    {expenseToDelete?.type_of_expense}
                  </Typography>
                </Grid2>
                <Grid2 item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Date:
                  </Typography>
                  <Typography variant="body1">
                    {expenseToDelete?.date &&
                      dayjs(expenseToDelete.date).format("DD MMM YYYY")}
                  </Typography>
                </Grid2>
                <Grid2 item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Created By:
                  </Typography>
                  <Typography variant="body1">
                    {expenseToDelete?.created_by}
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

export default Expenses;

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
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Typography
} from "@mui/material";
import {
  Business,
  Delete,
  Edit,
  Email,
  ErrorOutline,
  LocationOn,
  MoreVert,
  WarningAmber
} from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import AddCompanyForm from "./AddCompanyForm";
import CloseIcon from "@mui/icons-material/Close";
import Header from "../../../components/Header";
import { companyService } from "../../../api/api";
import { toast } from "react-toastify";

const CompanyDetails = () => {
  const [company, setCompany] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [currentCompany, setCurrentCompany] = useState({});
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [companyToDelete, setCompanyToDelete] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedMenuCompany, setSelectedMenuCompany] = useState(null);

  const handleMenuOpen = (event, company) => {
    setAnchorEl(event.currentTarget);
    setSelectedMenuCompany(company);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedMenuCompany(null);
  };

  useEffect(() => {
    loadCompanyDetails();
  }, []);

  const loadCompanyDetails = async () => {
    try {
      const response = await companyService.getAllCompanies();
      const dataWithSerialNumbers = response.data.map((item, index) => ({
        ...item,
        srNo: index + 1
      }));
      setCompany(dataWithSerialNumbers);
    } catch (error) {
      console.error("Error loading companies:", error);
    }
  };

  const handleDeleteClick = (company) => {
    setCompanyToDelete(company);
    setCurrentCompany(company);
    setOpenDeleteDialog(true);
    handleMenuClose();
  };

  const handleConfirmDelete = async () => {
    try {
      await companyService.deleteCompany(companyToDelete.id);
      toast.success("Company deleted successfully!");
      loadCompanyDetails();
    } catch (error) {
      toast.error("Failed to delete company");
      console.error("Delete error:", error);
    } finally {
      setOpenDeleteDialog(false);
    }
  };

  const handleEdit = () => {
    setCurrentCompany(selectedMenuCompany);
    setOpenForm(true);
    handleMenuClose();
  };

  const handleFormSuccess = () => {
    setOpenForm(false);
    loadCompanyDetails();
  };

  return (
    <Box m={3}>
      <Header
        title="Company Details"
        subtitle="Add and manage all the company details"
      />
      <Button
        variant="contained"
        onClick={() => {
          setCurrentCompany({});
          setOpenForm(true);
        }}
        sx={{ my: 2 }}
      >
        Add New Company
      </Button>

      <Box display="flex" flexDirection="column" gap={3}>
        {company.map((item) => (
          <Paper
            key={item.id}
            elevation={1}
            sx={{
              p: 3,
              borderRadius: 3,
              position: "relative",
              borderLeft: "6px solid #1976d2",
              transition: "transform 0.2s, box-shadow 0.2s",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
              }
            }}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="flex-start"
            >
              <Box flex={1}>
                <Box display="flex" alignItems="center" mb={1}>
                  <Business color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h6" fontWeight="bold">
                    {item.name}
                  </Typography>
                  <Chip
                    label={item.type}
                    color="primary"
                    size="small"
                    variant="outlined"
                    sx={{ ml: 2 }}
                  />
                </Box>

                <Box display="flex" alignItems="center" mb={1}>
                  <Email color="action" sx={{ mr: 1, fontSize: 20 }} />
                  <Typography variant="body1" color="text.secondary">
                    {item.email}
                  </Typography>
                </Box>

                {item.phone && (
                  <Box display="flex" alignItems="center" mb={1}>
                    <Phone color="action" sx={{ mr: 1, fontSize: 20 }} />
                    <Typography variant="body1">{item.phone}</Typography>
                  </Box>
                )}

                <Box display="flex" alignItems="center" mb={1}>
                  <LocationOn color="action" sx={{ mr: 1, fontSize: 20 }} />
                  <Typography variant="body1">{item.location}</Typography>
                </Box>

                {item.website && (
                  <Box display="flex" alignItems="center" mt={2}>
                    <Button
                      variant="outlined"
                      size="small"
                      href={
                        item.website.startsWith("http")
                          ? item.website
                          : `https://${item.website}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<Language />}
                    >
                      Visit Website
                    </Button>
                  </Box>
                )}
              </Box>

              <IconButton onClick={(e) => handleMenuOpen(e, item)}>
                <MoreVert />
              </IconButton>
            </Box>

            {item.description && (
              <Box mt={2} pt={2} borderTop="1px dashed #ddd">
                <Typography variant="body2" color="text.secondary">
                  {item.description}
                </Typography>
              </Box>
            )}
          </Paper>
        ))}
      </Box>

      {/* 3-dot menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleEdit}>
          <Edit sx={{ mr: 1 }} /> Edit
        </MenuItem>
        <MenuItem onClick={() => handleDeleteClick(selectedMenuCompany)}>
          <Delete sx={{ mr: 1 }} /> Delete
        </MenuItem>
      </Menu>

      {/* Add/Edit Form */}
      <Dialog
        open={openForm}
        onClose={() => setOpenForm(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          {currentCompany.id ? "Edit Company" : "Add New Company"}
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={() => setOpenForm(false)}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
        <Divider />
        <DialogContent>
          <AddCompanyForm
            companyToEdit={currentCompany}
            onSuccess={handleFormSuccess}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
      >
        <Box
          sx={{
            bgcolor: "error.light",
            color: "error.contrastText",
            p: 2,
            display: "flex",
            alignItems: "center"
          }}
        >
          <ErrorOutline sx={{ mr: 2 }} />
          <DialogTitle sx={{ color: "inherit", p: 0 }}>
            Confirm Deletion
          </DialogTitle>
        </Box>
        <DialogContent>
          <Box display="flex" alignItems="center" gap={2}>
            <WarningAmber color="warning" fontSize="large" />
            <DialogContentText>
              You are about to delete <strong>{currentCompany?.name}</strong>.
              This action is irreversible.
            </DialogContentText>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" onClick={() => setOpenDeleteDialog(false)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleConfirmDelete}
            startIcon={<Delete />}
          >
            Delete Permanently
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CompanyDetails;

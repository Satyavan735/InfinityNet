import {
  Box,
  Button,
  Grid2,
  MenuItem,
  TextField,
  Typography,
  useMediaQuery
} from "@mui/material";
import React, { useState } from "react";

import { companyService } from "../../../api/api";
import { toast } from "react-toastify";
import { useTheme } from "@emotion/react";

const AddCompanyForm = ({ companyToEdit, onSuccess }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [formData, setFormData] = useState({
    name: companyToEdit?.name || "",
    email: companyToEdit?.email || "",
    location: companyToEdit?.location ?? "",
    type: companyToEdit?.type || ""
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Prepare the data for submission
      const submissionData = {
        ...formData
      };

      // Call the appropriate service function
      if (companyToEdit?.id) {
        await companyService.updateCompany(companyToEdit.id, submissionData);
        toast.success("Company updated successfully!", {
          position: "bottom-right",
          autoClose: 3000
        });
      } else {
        await companyService.addNewCompany(submissionData);
        toast.success("Company added successfully!", {
          position: "bottom-right",
          autoClose: 3000
        });
      }

      // Reset form if it's a new entry
      if (!companyToEdit) {
        setFormData({
          name: "",
          email: "",
          location: "",
          type: ""
        });
      }

      // Call the success callback if provided
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error("Error saving company details:", error);
      toast.error("Failed to save company details. Please try again.", {
        position: "bottom-right",
        autoClose: 3000
      });
    }
  };

  return (
    <>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          width: "100%",
          maxWidth: "100%"
        }}
      >
        <Typography variant="h5" gutterBottom fontWeight={600}>
          {companyToEdit.id ? "Add Company Details" : "Add New Company"}
        </Typography>
        <TextField
          fullWidth
          label="Name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          margin="normal"
          required
          size="small"
        />
        <TextField
          size="small"
          fullWidth
          label="E-Mail ID"
          name="email"
          value={formData.email}
          onChange={handleChange}
          margin="normal"
          required
        />
        <TextField
          size="small"
          fullWidth
          label="Location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          margin="normal"
          required
        />
        <TextField
          size="small"
          fullWidth
          label="Type"
          name="type"
          value={formData.type}
          onChange={handleChange}
          margin="normal"
          required
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth={isMobile}
          sx={{ mt: 3 }}
        >
          {companyToEdit.id ? "Update Company Details" : "Add New Company"}
        </Button>
      </Box>
    </>
  );
};

export default AddCompanyForm;

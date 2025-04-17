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

import { adminService } from "../../../api/api";
import { toast } from "react-toastify";
import { useTheme } from "@emotion/react";

const AddAdminForm = ({ adminToEdit, onSuccess }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [formData, setFormData] = useState({
    name: adminToEdit?.name || "",
    email: adminToEdit?.email || "",
    password: adminToEdit?.password ?? ""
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
      if (adminToEdit?.id) {
        await adminService.updateAdmin(adminToEdit.id, submissionData);
        toast.success("Admin updated successfully!", {
          position: "bottom-right",
          autoClose: 3000
        });
      } else {
        await adminService.addNewAdmin(submissionData);
        toast.success("Admin added successfully!", {
          position: "bottom-right",
          autoClose: 3000
        });
      }

      // Reset form if it's a new entry
      if (!adminToEdit) {
        setFormData({
          name: "",
          email: "",
          password: ""
        });
      }

      // Call the success callback if provided
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error("Error saving admin details:", error);
      toast.error("Failed to save admin details. Please try again.", {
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
          {adminToEdit.id ? "Add Admin Details" : "Add New Admin"}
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
          type="password"
          label="Password"
          name="password"
          value={formData.password}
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
          {adminToEdit.id ? "Update Admin Details" : "Add New Admin"}
        </Button>
      </Box>
    </>
  );
};

export default AddAdminForm;

import {
  Box,
  Button,
  TextField,
  Typography,
  useMediaQuery
} from "@mui/material";
import React, { useState } from "react";

import { staffService } from "../../../api/api";
import { toast } from "react-toastify";
import { useTheme } from "@emotion/react";

const AddStaffForm = ({ staffToEdit, onSuccess }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [formData, setFormData] = useState({
    name: staffToEdit?.name || "",
    email: staffToEdit?.email || "",
    username: staffToEdit?.username ?? "",
    phone: staffToEdit?.phone || ""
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
      if (staffToEdit?.id) {
        await staffService.updateStaff(staffToEdit.id, submissionData);
        toast.success("Staff updated successfully!", {
          position: "bottom-right",
          autoClose: 3000
        });
      } else {
        await staffService.addStaff(submissionData);
        toast.success("Staff added successfully!", {
          position: "bottom-right",
          autoClose: 3000
        });
      }

      // Reset form if it's a new entry
      if (!staffToEdit) {
        setFormData({
          name: "",
          email: "",
          username: "",
          phone: ""
        });
      }

      // Call the success callback if provided
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error("Error saving staff details:", error);
      toast.error("Failed to save staff details. Please try again.", {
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
          {staffToEdit ? "Edit Staff Details" : "Add New Staff"}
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
        />
        <TextField
          fullWidth
          label="E-Mail ID"
          name="email"
          value={formData.email}
          onChange={handleChange}
          margin="normal"
          required
        />
        <TextField
          fullWidth
          label="Username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          margin="normal"
          required
        />
        <TextField
          fullWidth
          label="Contact No."
          name="phone"
          value={formData.phone}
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
          {staffToEdit ? "Update Staff Details" : "Add New Staff"}
        </Button>
      </Box>
    </>
  );
};

export default AddStaffForm;

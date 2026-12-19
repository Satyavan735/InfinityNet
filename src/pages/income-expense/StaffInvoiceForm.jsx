import React, { useState } from "react";
import { useTheme } from "@emotion/react";
import {
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
  useMediaQuery
} from "@mui/material";

import dayjs from "dayjs";
import { DatePicker } from "@mui/x-date-pickers";
import { toast } from "react-toastify";
import { staffInvoiceService } from "../../api/api";
const paymentTypes = ["Paid", "Pending", "Failed"];

const StaffInvoiceForm = ({ invoiceToEdit, onSuccess }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [formData, setFormData] = useState({
    staffname: invoiceToEdit?.staffname || "",
    amount: invoiceToEdit?.amount || "",
    paymentStatus: invoiceToEdit?.paymentStatus || "",
    date: invoiceToEdit?.date ? dayjs(invoiceToEdit.date) : dayjs()
  });
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleDateChange = (newDate) => {
    setFormData((prev) => ({ ...prev, date: newDate }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Prepare the data for submission
      const submissionData = {
        ...formData,
        date: formData.date.toISOString()
      };

      // Call the appropriate service function
      if (invoiceToEdit?.id) {
        await staffInvoiceService.updateStaffInvoice(
          invoiceToEdit.id,
          submissionData
        );
        toast.success("Invoice updated successfully!", {
          position: "bottom-right",
          autoClose: 3000
        });
      } else {
        await staffInvoiceService.createStaffInvoice(submissionData);
        toast.success("Invoice added successfully!", {
          position: "bottom-right",
          autoClose: 3000
        });
      }

      // Reset form if it's a new entry
      if (!invoiceToEdit) {
        setFormData({
          staffname: "",
          amount: "",
          paymentStatus: "",
          date: dayjs()
        });
      }

      // Call the success callback if provided
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error("Error saving invoice:", error);
      toast.error("Failed to save invoice. Please try again.", {
        position: "bottom-right",
        autoClose: 3000
      });
    }
  };
  return (
    <>
      {" "}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          width: "100%",
          maxWidth: "100%"
        }}
      >
        <Typography variant="h5" gutterBottom fontWeight={600}>
          {invoiceToEdit ? "Edit Invoice Entry" : "Add New Invoice"}
        </Typography>
        <TextField
          fullWidth
          select
          label="Payment Status"
          name="paymentStatus"
          value={formData.paymentStatus}
          onChange={handleChange}
          margin="normal"
          required
        >
          {paymentTypes.map((type, index) => (
            <MenuItem key={index} value={type}>
              {type}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          fullWidth
          label="Amount"
          name="amount"
          type="number"
          value={formData.amount}
          onChange={handleChange}
          margin="normal"
          required
        />

        <TextField
          fullWidth
          label="Staff Member"
          name="staffname"
          type="text"
          value={formData.staffname}
          onChange={handleChange}
          margin="normal"
          required
        />

        <DatePicker
          label="Date"
          value={formData.date}
          onChange={handleDateChange}
          format="YYYY-MM-DD"
          slotProps={{
            textField: {
              fullWidth: true,
              margin: "normal",
              required: true
            }
          }}
        />

        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth={isMobile}
          sx={{ mt: 3 }}
        >
          {invoiceToEdit ? "Update Invoice" : "Create Invoice"}
        </Button>
      </Box>
    </>
  );
};

export default StaffInvoiceForm;

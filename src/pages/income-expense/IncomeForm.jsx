import { useTheme } from "@emotion/react";
import {
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
  useMediaQuery
} from "@mui/material";
import React, { useState } from "react";
import dayjs from "dayjs";
import { DatePicker } from "@mui/x-date-pickers";
import { toast } from "react-toastify";
import { incomeService } from "../../api/api";
const incomeTypes = [
  "Installation Charges",
  "Subscription Fee",
  "Equipment Rental",
  "Maintenance Charges",
  "Upgrade Fee",
  "Late Payment Fee",
  "Salary",
  "Other"
];

const IncomeForm = ({ incomeToEdit, onSuccess }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [formData, setFormData] = useState({
    amount: incomeToEdit?.amount || "",
    type_of_income: incomeToEdit?.type_of_income || "",
    date: incomeToEdit?.date ? dayjs(incomeToEdit.date) : dayjs(),
    created_by: incomeToEdit?.created_by || ""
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
      if (incomeToEdit?.id) {
        await incomeService.updateIncome(incomeToEdit.id, submissionData);
        toast.success("Income updated successfully!", {
          position: "bottom-right",
          autoClose: 3000
        });
      } else {
        await incomeService.createIncome(submissionData);
        toast.success("Income added successfully!", {
          position: "bottom-right",
          autoClose: 3000
        });
      }

      // Reset form if it's a new entry
      if (!incomeToEdit) {
        setFormData({
          amount: "",
          type_of_income: "",
          date: dayjs(),
          created_by: ""
        });
      }

      // Call the success callback if provided
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error("Error saving income:", error);
      toast.error("Failed to save income. Please try again.", {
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
          {incomeToEdit ? "Edit Income Entry" : "Add New Income"}
        </Typography>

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
          select
          label="Type of Income"
          name="type_of_income"
          value={formData.type_of_income}
          onChange={handleChange}
          margin="normal"
          required
        >
          {incomeTypes.map((type, index) => (
            <MenuItem key={index} value={type}>
              {type}
            </MenuItem>
          ))}
        </TextField>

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

        <TextField
          fullWidth
          label="Created By"
          name="created_by"
          value={formData.created_by}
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
          {incomeToEdit ? "Update Income" : "Create Income"}
        </Button>
      </Box>
    </>
  );
};

export default IncomeForm;

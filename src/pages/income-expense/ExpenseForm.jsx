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
import { expenseService } from "../../api/api";
const expenseTypes = [
  "Infrastructure Costs",
  "Bandwidth Purchase",
  "Equipment Purchase",
  "Maintenance & Repairs",
  "Salaries & Wages",
  "Office Rent",
  "Utilities",
  "Marketing & Advertising",
  "Software Licenses",
  "Technical Support",
  "Transportation & Logistics",
  "Insurance",
  "Legal & Compliance Fees",
  "Training & Development",
  "Miscellaneous Expenses"
];

const ExpenseForm = ({ expenseToEdit, onSuccess }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [formData, setFormData] = useState({
    amount: expenseToEdit?.amount || "",
    type_of_expense: expenseToEdit?.type_of_expense || "",
    date: expenseToEdit?.date ? dayjs(expenseToEdit.date) : dayjs(),
    created_by: expenseToEdit?.created_by || ""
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
      if (expenseToEdit?.id) {
        await expenseService.updateExpense(expenseToEdit.id, submissionData);
        toast.success("Expense updated successfully!", {
          position: "bottom-right",
          autoClose: 3000
        });
      } else {
        await expenseService.createExpense(submissionData);
        toast.success("Expense added successfully!", {
          position: "bottom-right",
          autoClose: 3000
        });
      }

      // Reset form if it's a new entry
      if (!expenseToEdit) {
        setFormData({
          amount: "",
          type_of_expense: "",
          date: dayjs(),
          created_by: ""
        });
      }

      // Call the success callback if provided
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error("Error saving expense:", error);
      toast.error("Failed to save expense. Please try again.", {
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
          {expenseToEdit ? "Edit Expense Entry" : "Add New Expense"}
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
          label="Type of Expense"
          name="type_of_expense"
          value={formData.type_of_expense}
          onChange={handleChange}
          margin="normal"
          required
        >
          {expenseTypes.map((type, index) => (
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
          {expenseToEdit ? "Update Expense" : "Create Expense"}
        </Button>
      </Box>
    </>
  );
};

export default ExpenseForm;

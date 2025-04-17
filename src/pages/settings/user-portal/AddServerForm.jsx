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

import { serverService } from "../../../api/api";
import { toast } from "react-toastify";
import { useTheme } from "@emotion/react";

const serverStatusMap = [
  "Running",
  "Shut down",
  "Booting",
  "Restarting",
  "Unknown"
];
const serverType = ["PPPoE", "Static"];
const serviceItem = ["Internet", "DHCP"];
const AddServerForm = ({ serverToEdit, onSuccess }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [formData, setFormData] = useState({
    ipaddress: serverToEdit?.ip || "",
    hostname: serverToEdit?.hostname || "",
    alias: serverToEdit?.alias ?? "",
    status: serverToEdit?.status || "",
    serverType: serverToEdit?.serverType || "",
    service: serverToEdit?.service || "",
    mac: serverToEdit?.mac ?? "",
    uptime: serverToEdit?.uptime || "",
    username: serverToEdit?.username || "",
    password: serverToEdit?.password || ""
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
      if (serverToEdit?.id) {
        await serverService.updateServer(serverToEdit.id, submissionData);
        toast.success("Server updated successfully!", {
          position: "bottom-right",
          autoClose: 3000
        });
      } else {
        await serverService.addNewServer(submissionData);
        toast.success("Server added successfully!", {
          position: "bottom-right",
          autoClose: 3000
        });
      }

      // Reset form if it's a new entry
      if (!serverToEdit) {
        setFormData({
          ipaddress: "",
          hostname: "",
          alias: "",
          status: "",
          serverType: "",
          service: "",
          mac: "",
          uptime: "",
          username: "",
          password: ""
        });
      }

      // Call the success callback if provided
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error("Error saving server details:", error);
      toast.error("Failed to save server details. Please try again.", {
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
          {serverToEdit ? "Add Server Details" : "Add New Server"}
        </Typography>
        <TextField
          fullWidth
          label="IP"
          name="ipaddress"
          type="text"
          value={formData.ipaddress}
          onChange={handleChange}
          margin="normal"
          required
          size="small"
        />
        <TextField
          size="small"
          fullWidth
          label="Hostname"
          name="hostname"
          value={formData.hostname}
          onChange={handleChange}
          margin="normal"
          required
        />
        <TextField
          size="small"
          fullWidth
          label="Alias"
          name="alias"
          value={formData.alias}
          onChange={handleChange}
          margin="normal"
          required
        />
        <TextField
          size="small"
          fullWidth
          select
          label="Status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          margin="normal"
          required
        >
          {serverStatusMap?.map((state) => (
            <MenuItem key={state} value={state}>
              {state}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          size="small"
          fullWidth
          select
          label="Type"
          name="serverType"
          value={formData.serverType} // FIXED THIS LINE
          onChange={handleChange}
          margin="normal"
          required
        >
          {serverType?.map((state) => (
            <MenuItem key={state} value={state}>
              {state}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          size="small"
          fullWidth
          select
          label="Service"
          name="service"
          value={formData.service} // FIXED THIS LINE
          onChange={handleChange}
          margin="normal"
          required
        >
          {serviceItem?.map((state) => (
            <MenuItem key={state} value={state}>
              {state}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          size="small"
          fullWidth
          label="MAC"
          name="mac"
          type="text"
          value={formData.mac}
          onChange={handleChange}
          margin="normal"
          required
        />
        <TextField
          size="small"
          fullWidth
          label="Uptime"
          name="uptime"
          type="text"
          value={formData.uptime}
          onChange={handleChange}
          margin="normal"
          required
        />
        <TextField
          size="small"
          fullWidth
          label="Username"
          name="username"
          type="text"
          value={formData.username}
          onChange={handleChange}
          margin="normal"
          required
        />
        <TextField
          size="small"
          fullWidth
          label="Password"
          name="password"
          type="password"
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
          {serverToEdit ? "Update Server Details" : "Add New Server"}
        </Button>
      </Box>
    </>
  );
};

export default AddServerForm;

import React from "react";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Box } from "@mui/material";

const ReviewPay = ({ selectedPlan, personalDetails, addressDetails }) => {
  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Review Your Information
      </Typography>

      <Box mb={4}>
        <Typography variant="subtitle1">Plan Details</Typography>
        <Typography>
          {selectedPlan.title} - {selectedPlan.price}
        </Typography>
      </Box>

      <Box mb={4}>
        <Typography variant="subtitle1">Personal Information</Typography>
        <Typography>Name: {personalDetails.name}</Typography>
        <Typography>Email: {personalDetails.email}</Typography>
        <Typography>Phone: {personalDetails.phone}</Typography>
      </Box>

      <Box>
        <Typography variant="subtitle1">Address Information</Typography>
        <Typography>
          {addressDetails.house_no}, {addressDetails.address}
        </Typography>
        <Typography>
          {addressDetails.city}, {addressDetails.state} {addressDetails.zip}
        </Typography>
        <Typography>{addressDetails.country}</Typography>
      </Box>
    </Box>
  );
};
export default ReviewPay;

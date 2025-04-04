import React from "react";
import { Box, Typography, Divider, Chip, Stack } from "@mui/material";

const ReviewPay = ({ selectedPlan, personalDetails, addressDetails }) => {
  return (
    <Box sx={{ width: "100%", maxWidth: 800, mx: "auto" }}>
      <Typography
        variant="h5"
        gutterBottom
        sx={{
          fontWeight: 600,
          mb: 3,
          color: "primary.main"
        }}
      >
        Internet Service Summary
      </Typography>

      {/* Plan Details */}
      <Box
        sx={{
          mb: 4,
          p: 3,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
          backgroundColor: "background.paper",
          boxShadow: "0px 2px 8px rgba(0,0,0,0.05)"
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
          {selectedPlan.title}
        </Typography>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            color: "primary.main",
            mb: 2
          }}
        >
          {selectedPlan.price}
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle2" sx={{ mb: 2 }}>
          INCLUDED FEATURES:
        </Typography>
        <Stack
          direction="row"
          flexWrap="wrap"
          sx={{
            "& > *": {
              mr: "12px !important",
              mb: "8px !important",
              "&:last-child": {
                mr: 0
              }
            }
          }}
        >
          {selectedPlan.description.map((feature, index) => (
            <Chip
              key={index}
              label={feature}
              size="small"
              color="primary"
              variant="outlined"
              sx={{
                m: 0 // Remove any default margins
              }}
            />
          ))}
        </Stack>
      </Box>

      {/* Personal Information */}
      <Box
        sx={{
          mb: 4,
          p: 3,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
          backgroundColor: "background.paper",
          boxShadow: "0px 2px 8px rgba(0,0,0,0.05)"
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Personal Information
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ mb: 2 }}
        >
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Full Name:
            </Typography>
            <Typography>{personalDetails.name}</Typography>
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Email
            </Typography>
            <Typography>{personalDetails.email}</Typography>
          </Box>
        </Stack>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Phone
            </Typography>
            <Typography>{personalDetails.phone}</Typography>
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Alternate Phone
            </Typography>
            <Typography>
              {personalDetails.alternate_number || "Not provided"}
            </Typography>
          </Box>
        </Stack>
      </Box>

      {/* Address Information */}
      <Box
        sx={{
          mb: 4,
          p: 3,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
          backgroundColor: "background.paper",
          boxShadow: "0px 2px 8px rgba(0,0,0,0.05)"
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Installation Address
        </Typography>

        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Street Address
          </Typography>
          <Typography>
            {addressDetails.house_no}, {addressDetails.address}
          </Typography>
        </Box>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ mb: 2 }}
        >
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" color="text.secondary">
              City
            </Typography>
            <Typography>{addressDetails.city}</Typography>
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" color="text.secondary">
              State/Province
            </Typography>
            <Typography>{addressDetails.state}</Typography>
          </Box>
        </Stack>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" color="text.secondary">
              ZIP/Postal Code
            </Typography>
            <Typography>{addressDetails.zip}</Typography>
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Country
            </Typography>
            <Typography>{addressDetails.country}</Typography>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
};

export default ReviewPay;

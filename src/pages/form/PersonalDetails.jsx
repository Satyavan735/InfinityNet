import React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { Field } from "formik";

const PersonalDetails = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
        width: "100%"
      }}
    >
      {/* Full Name Field */}
      <Field name="personalDetails.name">
        {({ field, form, meta }) => (
          <TextField
            {...field}
            type="text"
            required
            fullWidth
            id="name"
            label="Full Name"
            placeholder="John"
            autoComplete="given-name"
            size="small"
            error={meta.touched && !!meta.error}
            helperText={meta.touched && meta.error}
            onChange={(e) => {
              // Ensure Formik knows about the change
              form.setFieldValue(field.name, e.target.value);
              form.setFieldTouched(field.name, true, false);
            }}
          />
        )}
      </Field>

      {/* Email Field */}
      <Field name="personalDetails.email">
        {({ field, form, meta }) => (
          <TextField
            {...field}
            type="email"
            required
            fullWidth
            id="email"
            label="Email"
            placeholder="infinitynet@gmail.com"
            size="small"
            error={meta.touched && !!meta.error}
            helperText={meta.touched && meta.error}
            onChange={(e) => {
              form.setFieldValue(field.name, e.target.value);

              form.setFieldTouched(field.name, true, false);
            }}
          />
        )}
      </Field>

      {/* Phone Number Fields */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 3,
          width: "100%"
        }}
      >
        <Field name="personalDetails.phone">
          {({ field, form, meta }) => (
            <TextField
              {...field}
              required
              type="tel" // Changed from number to tel for better mobile input
              fullWidth
              id="phone"
              label="Contact No"
              placeholder="7584869585"
              size="small"
              error={meta.touched && !!meta.error}
              helperText={meta.touched && meta.error}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                form.setFieldValue(field.name, value);
                form.setFieldTouched(field.name, true, false);
              }}
              slotProps={{ input: { maxLength: 10 } }}
            />
          )}
        </Field>

        <Field name="personalDetails.alternate_number">
          {({ field, form, meta }) => (
            <TextField
              {...field}
              fullWidth
              id="alternate_number"
              label="Alternate Number"
              placeholder="7474848595"
              size="small"
              type="tel"
              error={meta.touched && !!meta.error}
              helperText={meta.touched && meta.error}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                form.setFieldValue(field.name, value);
                form.setFieldTouched(field.name, true, false);
              }}
              slotProps={{ input: { maxLength: 10 } }}
            />
          )}
        </Field>
      </Box>
    </Box>
  );
};

export default PersonalDetails;

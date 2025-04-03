import React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import { Field } from "formik";
import { CheckBox } from "@mui/icons-material";

const AddressDetails = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
        width: "100%"
      }}
    >
      {/* Address Line 1 */}
      <Field name="addressDetails.address">
        {({ field, form, meta }) => (
          <TextField
            {...field}
            multiline
            required
            fullWidth
            id="address"
            name="address"
            label="Address line 1"
            placeholder="Apartment, suite,Street name and number"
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

      {/* Row 2: House No Floor No*/}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 3,
          width: "100%"
        }}
      >
        <Field name="addressDetails.house_no">
          {({ field, form, meta }) => (
            <TextField
              {...field}
              type="number"
              required
              fullWidth
              id="house_no"
              name="house_no"
              label="House No"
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
        <Field name="addressDetails.floor">
          {({ field, form, meta }) => (
            <TextField
              {...field}
              type="number"
              required
              fullWidth
              id="floor"
              name="floor"
              label="Floor No"
              placeholder="4"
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
      </Box>
      {/* Row 3: Tal District */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 3,
          width: "100%"
        }}
      >
        <Field name="addressDetails.tal">
          {({ field, form, meta }) => (
            <TextField
              {...field}
              type="text"
              required
              fullWidth
              id="tal"
              name="tal"
              label="Tal"
              placeholder="Tal"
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
        <Field name="addressDetails.district">
          {({ field, form, meta }) => (
            <TextField
              {...field}
              required
              fullWidth
              id="district"
              name="district"
              label="District"
              placeholder="Nanded"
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
      </Box>
      {/* Row 4: City & State */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 3,
          width: "100%"
        }}
      >
        <Field name="addressDetails.city">
          {({ field, form, meta }) => (
            <TextField
              {...field}
              type="text"
              required
              fullWidth
              id="city"
              name="city"
              label="City"
              placeholder="Pune"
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
        <Field name="addressDetails.state">
          {({ field, form, meta }) => (
            <TextField
              {...field}
              type="text"
              required
              fullWidth
              id="state"
              name="state"
              label="State/Province/Region"
              placeholder="Maharashtra"
              autoComplete="address-level1"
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
      </Box>

      {/* Row 3: Zip & Country */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 3,
          width: "100%"
        }}
      >
        <Field name="addressDetails.zip">
          {({ field, form, meta }) => (
            <TextField
              {...field}
              type="text"
              required
              fullWidth
              id="zip"
              name="zip"
              label="Zip / Postal code"
              placeholder="12345"
              autoComplete="postal-code"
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
        <Field name="addressDetails.country">
          {({ field, form, meta }) => (
            <TextField
              {...field}
              type="text"
              required
              fullWidth
              id="country"
              name="country"
              label="Country"
              placeholder="India"
              autoComplete="country"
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
      </Box>

      {/* Checkbox */}
      <Field name="addressDetails.saveAddress">
        {({ field, form }) => (
          <FormControlLabel
            control={
              <Checkbox
                {...field}
                checked={field.value === "yes"}
                onChange={(e) => {
                  form.setFieldValue(
                    field.name,
                    e.target.checked ? "yes" : "no"
                  );
                }}
              />
            }
            label="Use this address for my internet service installation"
            sx={{ mt: 1 }}
          />
        )}
      </Field>
    </Box>
  );
};
export default AddressDetails;

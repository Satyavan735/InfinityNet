/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  List,
  ListItem,
  Chip,
  Box,
  Typography,
  useTheme,
  useMediaQuery
} from "@mui/material";
import { packageService } from "../../../api/api";

const featureTemplates = [
  { label: "🚀 Speed", placeholder: "e.g., 50 Mbps" },
  { label: "🌐 Bandwidth", placeholder: "e.g., 100 GB" },
  { label: "🔗 Protocol", placeholder: "e.g., IPv4 / IPv6" },
  { label: "📡 Download/Upload", placeholder: "e.g., 50 Mbps / 10 Mbps" },
  { label: "📶 Connectivity Type", placeholder: "e.g., Broadband" },
  { label: "🔌 Connection Type", placeholder: "e.g., Fiber / DSL" },
  { label: "🔧 Wire Type", placeholder: "e.g., Copper" },
  { label: "📡 Wire Code", placeholder: "e.g., CAT5" },
  { label: "🔑 Security Deposit", placeholder: "e.g., ₹500 (Refundable)" },
  { label: "📆 Contract", placeholder: "e.g., No contract" },
  { label: "🎁 Extras", placeholder: "e.g., 24/7 Support" }
];

const PackageForm = ({ packageToEdit, onSuccess }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: [],
    buttonText: "",
    buttonVariant: "outlined",
    buttonColor: "primary"
  });

  const [featureValues, setFeatureValues] = useState(
    featureTemplates.map(() => "")
  );

  useEffect(() => {
    if (packageToEdit) {
      setFormData(packageToEdit);
      const newFeatureValues = featureTemplates.map((template) => {
        const existingFeature = packageToEdit.description.find((f) =>
          f.startsWith(template.label)
        );
        return existingFeature
          ? existingFeature.replace(`${template.label}: `, "")
          : "";
      });
      setFeatureValues(newFeatureValues);
    }
  }, [packageToEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFeatureChange = (index, value) => {
    const newFeatureValues = [...featureValues];
    newFeatureValues[index] = value;
    setFeatureValues(newFeatureValues);

    const newDescription = featureTemplates
      .map((template, i) =>
        newFeatureValues[i] ? `${template.label}: ${newFeatureValues[i]}` : null
      )
      .filter(Boolean);

    setFormData({ ...formData, description: newDescription });
  };

  const handleRemoveFeature = (index) => {
    const newFeatureValues = [...featureValues];
    newFeatureValues[index] = "";
    setFeatureValues(newFeatureValues);

    const newDescription = [...formData.description];
    const featureToRemove = `${featureTemplates[index].label}: `;
    const featureIndex = newDescription.findIndex((f) =>
      f.startsWith(featureToRemove)
    );
    if (featureIndex >= 0) {
      newDescription.splice(featureIndex, 1);
      setFormData({ ...formData, description: newDescription });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await packageService.updatePackage(formData.id, formData);
      } else {
        await packageService.createPackage(formData);
      }
      onSuccess();
    } catch (error) {
      console.error("Error saving package:", error);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%" }}>
      <TextField
        label="Package Title"
        name="title"
        value={formData.title}
        onChange={handleChange}
        fullWidth
        margin="normal"
        required
      />

      <TextField
        label="Price"
        name="price"
        value={formData.price}
        onChange={handleChange}
        fullWidth
        margin="normal"
        required
      />

      <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
        Package Features
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          gap: 2,
          mb: 2
        }}
      >
        {featureTemplates.map((template, index) => (
          <TextField
            key={index}
            label={template.label}
            placeholder={template.placeholder}
            value={featureValues[index]}
            onChange={(e) => handleFeatureChange(index, e.target.value)}
            fullWidth
            margin="normal"
          />
        ))}
      </Box>

      <Typography variant="subtitle1" sx={{ mb: 1 }}>
        Selected Features:
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1,
          mb: 2,
          p: 0,
          listStyle: "none"
        }}
        component="ul"
      >
        {formData.description.map((feature, index) => (
          <Chip
            key={index}
            label={feature}
            onDelete={() =>
              handleRemoveFeature(
                featureTemplates.findIndex((t) => feature.startsWith(t.label))
              )
            }
            sx={{
              maxWidth: "100%",
              "& .MuiChip-label": {
                whiteSpace: "normal",
                textOverflow: "clip"
              }
            }}
          />
        ))}
      </Box>

      <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
        {formData.id ? "Update Package" : "Create Package"}
      </Button>
    </Box>
  );
};

export default PackageForm;

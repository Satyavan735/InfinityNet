import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Typography
} from "@mui/material";
import React, { useState, useEffect } from "react";

import { DataGrid } from "@mui/x-data-grid";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import { packageService } from "../../../api/api";
import PackageForm from "./PackageForm";
import Header from "../../../components/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";

const ManageInternetPlans = () => {
  const [packages, setPackages] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [currentPackage, setCurrentPackage] = useState(null);
  const [openDetails, setOpenDetails] = useState(false);
  useEffect(() => {
    loadPackages();
  }, []);

  const loadPackages = async () => {
    try {
      const response = await packageService.getAllPackages();
      setPackages(response.data);
    } catch (error) {
      console.error("Error loading packages:", error);
    }
  };
  const handleDelete = async (id) => {
    try {
      await packageService.deletePackage(id);
      loadPackages();
    } catch (error) {
      console.error("Error in deleting package", error);
    }
  };
  const handleFormSuccess = () => {
    setOpenForm(false);
    loadPackages();
  };

  const columns = [
    { field: "title", headerName: "Package", width: 200 },
    { field: "price", headerName: "Price", width: 150 },
    {
      field: "description",
      headerName: "Features",
      width: 600,
      renderCell: (params) => (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 0.5,
            maxHeight: "100px",
            alignContent: "flex-start",
            alignItems: "center"
          }}
        >
          {params.value.slice(0, 3).map((feature, index) => {
            // Only take first 3 features
            const stringHash = Math.abs(
              Array.from(feature).reduce((hash, char) => {
                return char.charCodeAt(0) + (hash << 6) + (hash << 16) - hash;
              }, 0)
            );

            const colors = [
              "#e3f2fd",
              "#e8f5e9",
              "#f3e5f5",
              "#ffebee",
              "#fff8e1",
              "#e0f7fa"
            ];
            const bgColor = colors[stringHash % colors.length];

            return (
              <Chip
                key={index}
                label={feature}
                size="small"
                sx={{
                  my: "10px", // Remove vertical margin
                  backgroundColor: bgColor,
                  color: "#000",
                  fontWeight: 500,
                  maxWidth: 300,
                  "& .MuiChip-label": {
                    whiteSpace: "normal",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical"
                  }
                }}
              />
            );
          })}
          {params.value.length > 3 && ( // Show "+N more" if there are more features
            <Chip
              label={`+${params.value.length - 3} more`}
              size="small"
              sx={{
                backgroundColor: "#f5f5f5",
                color: "#666",
                fontStyle: "italic"
              }}
            />
          )}
        </Box>
      )
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 180, // Increased width to accommodate new button
      renderCell: (params) => (
        <>
          <IconButton
            onClick={() => {
              setCurrentPackage(params.row);
              setOpenDetails(true); // New state for details dialog
            }}
            aria-label="view details"
          >
            <VisibilityIcon />
          </IconButton>
          <IconButton
            onClick={() => {
              setCurrentPackage(params.row);
              setOpenForm(true);
            }}
            aria-label="edit"
          >
            <Edit />
          </IconButton>
          <IconButton
            onClick={() => handleDelete(params.row.id)}
            aria-label="delete"
          >
            <Delete />
          </IconButton>
        </>
      )
    }
  ];

  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Manage Internet Plans"
          subtitle="Configure and optimize your network service offerings"
        />
      </Box>
      <div style={{ height: 600, width: "100%" }}>
        <Button
          variant="contained"
          onClick={() => {
            setCurrentPackage(null);
            setOpenForm(true);
          }}
          style={{ marginBottom: 16 }}
        >
          Add New Package
        </Button>

        <DataGrid
          rows={packages}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[10]}
          getRowId={(row) => row.id}
          autoHeight
          sx={{
            maxHeight: "70vh", // Maximum height it can grow to
            minHeight: "200px" // Minimum height when empty
          }}
        />

        <Dialog
          open={openForm}
          onClose={() => setOpenForm(false)}
          maxWidth="md"
          fullWidth
          disableRestoreFocus
        >
          <DialogTitle>
            {currentPackage ? "Edit Package" : "Create New Package"}
          </DialogTitle>
          <IconButton
            aria-label="close"
            onClick={() => setOpenForm(false)}
            sx={(theme) => ({
              position: "absolute",
              right: 8,
              top: 8,
              color: theme.palette.grey[500]
            })}
          >
            <CloseIcon />
          </IconButton>
          <Divider orientation="horizontal" />
          <DialogContent>
            <PackageForm
              packageToEdit={currentPackage}
              onSuccess={handleFormSuccess}
            />
          </DialogContent>
        </Dialog>
        {/* View Details Dialog */}
        <Dialog
          open={openDetails}
          onClose={() => setOpenDetails(false)}
          maxWidth="md"
          fullWidth
          disableRestoreFocus
          slotProps={{
            sx: {
              borderRadius: 2,
              boxShadow: 3
            }
          }}
        >
          <Card sx={{ p: 0 }}>
            <DialogTitle
              sx={{
                p: 3,
                position: "relative",
                borderBottom: "1px solid",
                borderColor: "divider"
              }}
            >
              <Typography variant="h5" component="div" sx={{ fontWeight: 600 }}>
                Package Details
              </Typography>
              <IconButton
                aria-label="close"
                onClick={() => setOpenDetails(false)}
                sx={{
                  position: "absolute",
                  right: 16,
                  top: 16,
                  color: "text.secondary"
                }}
              >
                <CloseIcon />
              </IconButton>
            </DialogTitle>

            <DialogContent sx={{ p: 3 }}>
              {currentPackage && (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 3
                  }}
                >
                  {/* Title and Price Section */}
                  <Box className="bg-body-tertiary m-2 p-3 rounded-2">
                    <Typography
                      variant="h4"
                      sx={{
                        fontWeight: 700,

                        mb: 1
                      }}
                    >
                      {currentPackage.title}
                    </Typography>
                    <Typography
                      variant="h2"
                      sx={{
                        fontWeight: 600,
                        color: "primary.main"
                      }}
                    >
                      {currentPackage.price}
                      <Typography
                        component="span"
                        variant="body1"
                        className="text-primary"
                        sx={{
                          ml: 1,
                          color: "text.secondary"
                        }}
                      >
                        per month
                      </Typography>
                    </Typography>
                  </Box>

                  <Divider />

                  {/* Features Grid */}
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                      gap: 2
                    }}
                  >
                    {currentPackage.description.map((feature, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: "flex",
                          gap: 1.5,
                          alignItems: "flex-start"
                        }}
                      >
                        <CheckCircleRoundedIcon
                          sx={{
                            width: 20,
                            color: "primary.main",
                            mt: "2px"
                          }}
                        />
                        <Typography variant="body1">{feature}</Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              )}
            </DialogContent>
          </Card>
        </Dialog>
      </div>
    </Box>
  );
};

export default ManageInternetPlans;

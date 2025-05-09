import {
  Box,
  Button,
  Card,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Grid2,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  MenuItem,
  Select,
  Typography
} from "@mui/material";
import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import UpgradeIcon from "@mui/icons-material/Upgrade";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { networkConnectionService } from "../../api/api";
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  ErrorOutline,
  WarningAmber
} from "@mui/icons-material";
import {
  DataGrid,
  GridToolbar,
  GridToolbarQuickFilter,
  GridRowModes,
  GridActionsCellItem,
  GridRowEditStopReasons,
  useGridApiRef
} from "@mui/x-data-grid";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Close";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import CustomToolbarDataGrid from "../../components/CustomToolbarDataGrid";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
const AllCustomerDetails = () => {
  const [connections, setConnections] = useState([]);
  const [openDetails, setOpenDetails] = useState(false);
  const [currentConnection, setCurrentConnection] = useState(null);
  const [rowModesModel, setRowModesModel] = useState({});
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [connectionToDelete, setConnectionToDelete] = useState(null);
  const apiRef = useGridApiRef();

  const loadConnections = async () => {
    try {
      const response = await networkConnectionService.getAllConnection();

      const dataWithStatus = await Promise.all(
        response.data.map(async (item, index) => {
          const today = dayjs();
          const dueDate = dayjs(item.dueDate);
          const daysRemaining = dueDate.diff(today, "day");

          let status = item.status;
          let needsStatusUpdate = false;

          if (daysRemaining <= 0 && status === "Active") {
            status = "Plan Expired";
            needsStatusUpdate = true;
          }

          // Update status in DB if necessary
          if (needsStatusUpdate) {
            try {
              await networkConnectionService.updateConnectionStatus(
                item.connectionId,
                status
              );
            } catch (err) {
              console.error("Failed to update plan status:", err);
              status = item.status; // revert if update fails
            }
          }

          return {
            ...item,
            srNo: index + 1,
            formattedDate: item.connectionDate
              ? dayjs(item.connectionDate).format("DD MMM YYYY")
              : "N/A",
            daysRemaining,
            status
          };
        })
      );

      setConnections(dataWithStatus);
    } catch (error) {
      console.error("Error loading connections:", error);
    }
  };

  useEffect(() => {
    loadConnections();
  }, []);
  const handleEditClick = (id) => () => {
    setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.Edit } });
  };

  const handleDeleteClick = (id) => () => {
    const connection = connections.find((row) => row.connectionId === id);
    console.log("Delete Connection", connection);
    setConnectionToDelete(connection);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await networkConnectionService.deleteConnection(
        connectionToDelete.connectionId
      );
      toast.success("Connection deleted successfully!", {
        position: "bottom-right",
        autoClose: 2000
      });
      loadConnections();
    } catch (error) {
      toast.error("Failed to delete connection", {
        position: "bottom-right",
        autoClose: 2000
      });
      console.error("Error deleting connection:", error);
    } finally {
      setDeleteDialogOpen(false);
      setConnectionToDelete(null);
    }
  };

  const handleCancelClick = (id) => () => {
    setRowModesModel({
      ...rowModesModel,
      [id]: { mode: GridRowModes.View, ignoreModifications: true }
    });
  };

  const handleRowModesModelChange = (newRowModesModel) => {
    setRowModesModel(newRowModesModel);
  };

  const handleRowEditStop = (params, event) => {
    if (params.reason === GridRowEditStopReasons.rowFocusOut) {
      event.defaultMuiPrevented = true;
    }
  };

  const processRowUpdate = async (newRow) => {
    try {
      await networkConnectionService.updateConnectionStatus(
        newRow.connectionId,
        newRow.status // just the status string directly
      );

      toast.success("Status updated successfully!", {
        position: "bottom-right"
      });
      await loadConnections(); // 🔁 Refresh the DataGrid with updated data

      return { ...newRow }; // This tells DataGrid the update was successful
    } catch (error) {
      toast.error("Failed to update status");
      console.error("Update error:", error);
      throw error; // Let DataGrid know update failed
    }
  };

  const columns = [
    {
      field: "srNo",
      headerName: "Sr. No",
      width: 80,
      editable: false
    },
    {
      field: "invoiceId",
      headerName: "Invoice ID",
      width: 120,
      editable: false
    },
    {
      field: "connectionId",
      headerName: "Connection ID",
      width: 150,
      editable: false
    },
    {
      field: "customerName",
      headerName: "Customer Name",
      width: 150,
      editable: false
    },

    { field: "planName", headerName: "Plan Name", width: 120, editable: false },
    {
      field: "planPrice",
      headerName: "Plan Price",
      width: 120,
      editable: false
    },
    {
      field: "formattedDate",
      headerName: "Connection Date",
      width: 150,
      //valueFormatter: (params) => dayjs(params.value).format("DD MMM YYYY"),
      editable: false
    },
    {
      field: "status",
      headerName: "Status",
      width: 150,
      editable: true,
      type: "singleSelect",
      valueOptions: [
        "Active",
        "Inactive",
        "Pending",
        "Plan Upgraded",
        "Plan Expired"
      ],
      renderEditCell: (params) => (
        <Select
          value={params.value}
          onChange={(e) =>
            params.api.setEditCellValue({
              id: params.id,
              field: params.field,
              value: e.target.value
            })
          }
          fullWidth
          autoFocus
        >
          {params.colDef.valueOptions.map((option) => (
            <MenuItem
              key={option}
              value={option}
              disabled={option === "Plan Expired"}
            >
              {option}
            </MenuItem>
          ))}
        </Select>
      ),
      renderCell: (params) => {
        let icon;
        let color;

        switch (params.value) {
          case "Active":
            icon = <CheckCircleRoundedIcon />;
            color = "success";
            break;
          case "Inactive":
            icon = <WarningAmber />;
            color = "error";
            break;
          case "Pending":
            icon = <ErrorOutline />;
            color = "warning";
            break;
          case "Plan Upgraded":
            icon = <UpgradeIcon />;
            color = "info";
            break;
          case "Plan Expired":
            icon = <HighlightOffIcon />;
            color = "error";
            break;
          default:
            icon = null;
            color = "default";
        }

        return (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            width="100%"
            height="100%"
          >
            <Chip
              icon={icon}
              label={params.value}
              color={color}
              variant="outlined"
              size="small"
            />
          </Box>
        );
      }
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 150,
      type: "actions",
      getActions: ({ id }) => {
        const isInEditMode = rowModesModel[id]?.mode === GridRowModes.Edit;

        if (isInEditMode) {
          return [
            <GridActionsCellItem
              icon={<SaveIcon />}
              label="Save"
              onClick={() =>
                setRowModesModel((prev) => ({
                  ...prev,
                  [id]: { mode: GridRowModes.View }
                }))
              }
            />,
            <GridActionsCellItem
              icon={<CancelIcon />}
              label="Cancel"
              onClick={handleCancelClick(id)}
            />
          ];
        }

        return [
          <GridActionsCellItem
            icon={<VisibilityIcon />}
            label="View"
            onClick={() => {
              setCurrentConnection(
                connections.find((row) => row.connectionId === id)
              );
              setOpenDetails(true);
            }}
          />,
          <GridActionsCellItem
            icon={<EditIcon />}
            label="Edit"
            onClick={handleEditClick(id)}
          />,
          <GridActionsCellItem
            icon={<DeleteIcon />}
            label="Delete"
            onClick={handleDeleteClick(id)}
          />
        ];
      }
    }
  ];

  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Customer Details"
          subtitle="Efficiently handle customer data, profiles, and interactions"
        />
      </Box>
      <div style={{ height: 600, width: "100%" }}>
        <DataGrid
          apiRef={apiRef}
          rows={connections}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[10]}
          getRowId={(row) => row.connectionId}
          autoHeight
          slots={{ toolbar: CustomToolbarDataGrid }}
          pageSizeOptions={[10, 20, 50]}
          pagination
          initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
          editMode="row"
          rowModesModel={rowModesModel}
          onRowModesModelChange={handleRowModesModelChange}
          onRowEditStop={handleRowEditStop}
          processRowUpdate={processRowUpdate}
          localeText={{
            noRowsLabel: "No Customer Details" // Custom message when no rows are available
          }}
          sx={{
            maxHeight: "70vh",
            minHeight: "200px",
            "& .MuiDataGrid-footerContainer": {
              padding: "0 !important"
            },
            "& .MuiTablePagination-root p": {
              display: "flex",
              alignItems: "center",
              height: "100%",
              marginTop: "auto",
              marginBottom: "auto"
            }
          }}
        />

        {/* Details Dialog */}
        <Dialog
          open={openDetails}
          onClose={() => setOpenDetails(false)}
          maxWidth="md"
          fullWidth
          disableRestoreFocus
        >
          <DialogTitle
            sx={{
              position: "relative",
              borderBottom: "1px solid",
              borderColor: "divider"
            }}
          >
            Connection Details
          </DialogTitle>
          <IconButton
            aria-label="close"
            onClick={() => setOpenDetails(false)}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500]
            }}
          >
            <CloseIcon />
          </IconButton>
          <DialogContent sx={{ p: 3 }}>
            {currentConnection && (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 3
                }}
              >
                {/* Header Section - Updated text color to white */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                    gap: 2,
                    p: 3,
                    backgroundColor: "primary.dark",
                    color: "common.white", // Changed to white text
                    borderRadius: 2,
                    boxShadow: 1
                  }}
                >
                  <Box>
                    <Typography
                      variant="h4"
                      fontWeight={600}
                      sx={{ color: "common.white" }}
                    >
                      {currentConnection.customerName}
                    </Typography>
                    <Typography
                      variant="subtitle1"
                      sx={{ color: "common.white" }}
                    >
                      {currentConnection.email} | {currentConnection.phone}
                    </Typography>
                  </Box>
                  <Chip
                    label={currentConnection.status}
                    color={
                      currentConnection.status === "Pending"
                        ? "warning"
                        : currentConnection.status === "Active"
                        ? "success"
                        : currentConnection.status === "Plan Upgraded"
                        ? "info"
                        : "error"
                    }
                    sx={{
                      fontWeight: 600,
                      fontSize: "1rem",
                      px: 2,
                      py: 1,
                      color: "common.white"
                    }}
                  />
                </Box>

                {/* Connection Details */}
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                    gap: 3,
                    p: 3,
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 2
                  }}
                >
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      Connection ID
                    </Typography>
                    <Typography variant="body1" mb={2}>
                      {currentConnection.connectionId}
                    </Typography>

                    <Typography variant="subtitle2" color="text.secondary">
                      Invoice ID
                    </Typography>
                    <Typography variant="body1" mb={2}>
                      {currentConnection.invoiceId}
                    </Typography>

                    <Typography variant="subtitle2" color="text.secondary">
                      Connection Date
                    </Typography>
                    <Typography variant="body1">
                      {new Date(
                        currentConnection.connectionDate
                      ).toLocaleString()}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      Plan Name
                    </Typography>
                    <Typography variant="body1" mb={2}>
                      {currentConnection.planName}
                    </Typography>

                    <Typography variant="subtitle2" color="text.secondary">
                      Plan Price
                    </Typography>
                    <Typography variant="body1" mb={2}>
                      {currentConnection.planPrice}
                    </Typography>
                  </Box>
                </Box>

                {/* Address Section */}
                <Box
                  sx={{
                    p: 3,
                    backgroundColor: "background.paper",
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 2
                  }}
                >
                  <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                    Address Details
                  </Typography>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                      gap: 2
                    }}
                  >
                    <Box>
                      <Typography variant="body1">
                        <strong>House No:</strong> {currentConnection.houseNo}
                      </Typography>
                      <Typography variant="body1">
                        <strong>Floor:</strong> {currentConnection.floor}
                      </Typography>
                      <Typography variant="body1">
                        <strong>Address:</strong> {currentConnection.address}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body1">
                        <strong>City:</strong> {currentConnection.city}
                      </Typography>
                      <Typography variant="body1">
                        <strong>State:</strong> {currentConnection.state}
                      </Typography>
                      <Typography variant="body1">
                        <strong>Zip:</strong> {currentConnection.zip}
                      </Typography>
                      <Typography variant="body1">
                        <strong>Country:</strong> {currentConnection.country}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                {/* Contact Details */}
                <Box
                  sx={{
                    p: 3,
                    backgroundColor: "background.default",
                    borderRadius: 2,
                    border: "1px dashed",
                    borderColor: "divider"
                  }}
                >
                  <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                    Contact Information
                  </Typography>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                      gap: 2
                    }}
                  >
                    <Box>
                      <Typography variant="body1">
                        <strong>Primary Phone:</strong>{" "}
                        {currentConnection.phone}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body1">
                        <strong>Alternate Phone:</strong>{" "}
                        {currentConnection.alternateNumber}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                {/* Plan Features - Updated to match your layout */}
                <Box
                  sx={{
                    p: 3,
                    backgroundColor: "background.paper",
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider"
                  }}
                >
                  <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                    Plan Features
                  </Typography>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                      gap: 2
                    }}
                  >
                    {currentConnection.planFeatures.map((feature, index) => (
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
              </Box>
            )}
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={deleteDialogOpen}
          onClose={() => setDeleteDialogOpen(false)}
        >
          <Box
            sx={{
              bgcolor: "error.light",
              color: "error.contrastText",
              p: 2,
              borderTopLeftRadius: 3,
              borderTopRightRadius: 3,
              display: "flex",
              alignItems: "center"
            }}
          >
            <ErrorOutline sx={{ mr: 1.5, fontSize: 20 }} />
            <DialogTitle sx={{ color: "inherit", p: 0, fontSize: "1rem" }}>
              Confirm Delete
            </DialogTitle>
          </Box>

          <DialogContent>
            <DialogContentText sx={{ marginTop: "10px" }}>
              Are you sure you want to delete connection{" "}
              {connectionToDelete?.connectionId}? This action cannot be undone.
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
            <Button
              onClick={handleConfirmDelete}
              color="error"
              variant="contained"
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    </Box>
  );
};

export default AllCustomerDetails;

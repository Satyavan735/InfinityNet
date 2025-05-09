/* eslint-disable no-unused-vars */

import {
  Alert,
  Box,
  Chip,
  CircularProgress,
  Divider,
  MenuItem,
  Paper,
  Select,
  Typography
} from "@mui/material";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import UpgradeIcon from "@mui/icons-material/Upgrade";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import React, { useEffect, useState } from "react";
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  ErrorOutline,
  WarningAmber
} from "@mui/icons-material";
import {
  DataGrid,
  GridRowModes,
  GridActionsCellItem,
  GridRowEditStopReasons,
  useGridApiRef
} from "@mui/x-data-grid";
import dayjs from "dayjs";
import CustomToolbarDataGrid from "../../components/CustomToolbarDataGrid";
import { issueService, staffService } from "../../api/api";
import { useAuth } from "../../api/useAuth";
import Header from "../../components/Header";
import { toast } from "react-toastify";

import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Close";

const AllReportedIssues = () => {
  const [issues, setIssues] = useState(null);
  const [openDetails, setOpenDetails] = useState(false);
  const [currentIssue, setCurrentIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rowModesModel, setRowModesModel] = useState({});
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [issueToDelete, setIssueToDelete] = useState(null);
  const [staff, setStaff] = useState([]);
  const apiRef = useGridApiRef();
  const { user } = useAuth();
  const loadStaffDetails = async () => {
    try {
      const response = await staffService.getAllStaff();

      setStaff(response.data);
    } catch (error) {
      console.error("Error loading staff:", error);
    }
  };
  const loadIssue = async () => {
    try {
      setLoading(true);
      const response = await issueService.getAllIssue();
      // Sort issues by date in descending order (most recent first)
      const sortedData = response.data.sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );

      // Add serial numbers after sorting
      const dataWithSerialNumbers = sortedData.map((item, index) => ({
        ...item,
        srNo: index + 1, // 1-based indexing
        formattedDate: item.date
          ? dayjs(item.date).format("DD MMM YYYY")
          : "N/A"
      }));

      setIssues(dataWithSerialNumbers);
    } catch (err) {
      console.error("Error loading active plan:");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadIssue();
    loadStaffDetails();
  }, []);

  const handleEditClick = (id) => () => {
    setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.Edit } });
  };

  const handleDeleteClick = (id) => () => {
    const issue = issues.find((row) => row.id === id);
    console.log("Delete Issue", issue);
    setIssueToDelete(issue);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await issueService.deleteIssue(issueToDelete.id);
      toast.success("Issue deleted successfully!", {
        position: "bottom-right",
        autoClose: 2000
      });
      loadIssue();
    } catch (error) {
      toast.error("Failed to delete Issue", {
        position: "bottom-right",
        autoClose: 2000
      });
      console.error("Error deleting Issue:", error);
    } finally {
      setDeleteDialogOpen(false);
      setIssueToDelete(null);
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
      await issueService.updateIssue(newRow.id, {
        status: newRow.status,
        staff: newRow.staff
      });

      toast.success("Issue updated successfully!", {
        position: "bottom-right"
      });
      await loadIssue(); // 🔁 Refresh the DataGrid with updated data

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
    { field: "connectionId", headerName: "Connection ID", width: 120 },
    { field: "customerName", headerName: "Customer Name", width: 150 },
    { field: "issue", headerName: "Connectivity Issue", width: 280 },
    {
      field: "formattedDate",
      headerName: "Date",
      width: 100,
      //valueFormatter: (params) => dayjs(params.value).format("DD MMM YYYY"),
      editable: false
    },
    {
      field: "status",
      headerName: "Resolution Status",
      width: 130,
      editable: true,
      type: "singleSelect",
      valueOptions: ["Resolved", "In progress", "Pending"],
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
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </Select>
      ),
      renderCell: (params) => {
        let icon;
        let color;

        switch (params.value) {
          case "Resolved":
            icon = <CheckCircleRoundedIcon />;
            color = "success";
            break;
          case "In progress":
            icon = <WarningAmber />;
            color = "error";
            break;
          case "Pending":
            icon = <ErrorOutline />;
            color = "warning";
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
      field: "staff",
      headerName: "Staff Allocated",
      width: 150,
      editable: true,
      type: "singleSelect",
      valueOptions: staff.map((staffMember) => staffMember.name), // Use staff names as options
      renderEditCell: (params) => (
        <Select
          value={params.value || "Not Assigned"}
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
          <MenuItem value="Not Assigned">Not Assigned</MenuItem>
          {staff.map((staffMember) => (
            <MenuItem key={staffMember.id} value={staffMember.name}>
              {staffMember.name}
            </MenuItem>
          ))}
        </Select>
      )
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
              setCurrentIssue(issues.find((row) => row.id === id));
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
    <>
      <Box m="10px">
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Header
            title="All Reported Issues"
            subtitle="Welcome to your All Reported Issues"
          />
        </Box>
        <div style={{ height: 600, width: "100%" }}>
          <DataGrid
            apiRef={apiRef}
            rows={issues}
            columns={columns}
            getRowId={(row) => row.id}
            pageSize={10}
            rowsPerPageOptions={[10]}
            autoHeight
            slots={{ toolbar: CustomToolbarDataGrid }}
            pageSizeOptions={[10, 20, 50]}
            pagination
            editMode="row"
            rowModesModel={rowModesModel}
            onRowModesModelChange={handleRowModesModelChange}
            onRowEditStop={handleRowEditStop}
            processRowUpdate={processRowUpdate}
            initialState={{
              pagination: { paginationModel: { pageSize: 10 } }
            }}
            sx={{
              maxHeight: "70vh", // Maximum height it can grow to
              minHeight: "200px", // Minimum height when empty
              // Remove extra padding/margin
              "& .MuiDataGrid-footerContainer": {
                padding: "0 !important"
              },

              // Fix pagination text (p tag inside)
              "& .MuiTablePagination-root p": {
                display: "flex",
                alignItems: "center", // ✅ Vertically center the label
                height: "100%", // Stretch to match container
                marginTop: "auto", // Reset any odd alignment
                marginBottom: "auto"
              }
            }}
          />
        </div>
      </Box>
    </>
  );
};

export default AllReportedIssues;

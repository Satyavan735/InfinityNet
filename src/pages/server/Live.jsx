import { Box, Toolbar, Typography, useTheme } from "@mui/material";
import React, { useMemo, useState } from "react";
import Header from "../../components/Header";
import {
  DataGrid,
  GridToolbar,
  GridToolbarQuickFilter,
  GridRowModes,
  GridActionsCellItem,
  GridRowEditStopReasons
} from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { mockDataLiveConnection } from "../../data/mockData";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import LockOpenRoundedIcon from "@mui/icons-material/LockOpenRounded";
import GppGoodRoundedIcon from "@mui/icons-material/GppGoodRounded";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/DeleteOutlined";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Close";
//To CRUD Operation on Table

//To add Search Quick Bar with filters
const CustomToolbar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      p={1}
    >
      <Box
        sx={{
          display: "flex",
          gap: "8px",
          "& .MuiButtonBase-root": {
            backgroundColor: colors.blueAccent[600], // Buttons background
            color: theme.palette.mode === "dark" ? "#fff" : "#000", // Text color
            borderRadius: "5px",
            padding: "5px 10px",
            minWidth: "40px",
            "&:hover": {
              backgroundColor: colors.blueAccent[700] // Darker shade on hover
            }
          }
        }}
      >
        <GridToolbar />
      </Box>

      <Box
        sx={{
          background: "f2f0f0", // Background for the search bar
          padding: "5px",
          borderRadius: "5px",
          display: "flex",
          alignItems: "center",
          "& .MuiInputBase-root": {
            borderRadius: "4px",
            paddingLeft: "4px",
            border:
              theme.palette.mode === "dark"
                ? "1px solid rgb(208, 207, 207)"
                : `1px solid ${colors.grey[900]}` // Change the border color for light mode if needed
          }
        }}
      >
        <GridToolbarQuickFilter />
      </Box>
    </Box>
  );
};

const Live = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [rows, setRows] = useState(mockDataLiveConnection);
  const [rowModesModel, setRowModesModel] = useState({});
  // Memoize rows with Serial Numbers
  const updatedRows = useMemo(() => {
    return rows.map((row, index) => ({
      ...row,
      sno: index + 1 // Assign serial number dynamically
    }));
  }, [rows]);
  const handleEditClick = (id) => () => {
    setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.Edit } });
  };

  const handleSaveClick = (id) => () => {
    setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.View } });
  };

  const handleDeleteClick = (id) => () => {
    setRows(rows.filter((row) => row.id !== id));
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
  const columns = [
    {
      field: "sno",
      headerName: "S.No",
      width: 70
    },
    { field: "id", headerName: "ID", width: 70, editable: false },
    {
      field: "Username",
      headerName: "Username",
      flex: 1,
      cellClassName: "username-column-cell",
      editable: true
    },
    {
      field: "IP Address",
      headerName: "IP Address",
      headerAlign: "left",
      align: "left",
      editable: true
    },
    {
      field: "Type",
      headerName: "Type",
      flex: 1,
      editable: true
    },
    {
      field: "MAC",
      headerName: "MAC",
      flex: 1,
      editable: true
    },
    {
      field: "Uptime",
      headerName: "Uptime",
      flex: 1,
      editable: true
    },
    {
      field: "Remark",
      headerName: "Remark",
      flex: 1,
      editable: true,
      renderCell: ({ row: { Remark } }) => {
        return (
          <Box
            width="80%"
            m="10px auto"
            p="5px"
            display="flex"
            justifyContent="center"
            backgroundColor={
              Remark === "Active"
                ? colors.greenAccent[600]
                : colors.blueAccent[500]
            }
            borderRadius="4px"
          >
            {Remark === "Active" && <AdminPanelSettingsRoundedIcon />}
            {Remark === "Idle" && <LockOpenRoundedIcon />}
            {Remark === "Inactive" && <GppGoodRoundedIcon />}
            <Typography
              color={colors.grey[100]}
              sx={{
                ml: "5px",
                fontSize: "12px",
                textAlign: "center",
                mt: "2px"
              }}
            >
              {Remark}
            </Typography>
          </Box>
        );
      }
    },
    {
      field: "actions",
      headerName: "Actions",
      type: "actions",
      flex: 1,
      getActions: ({ id }) => {
        const isInEditMode = rowModesModel[id]?.mode === GridRowModes.Edit;

        if (isInEditMode) {
          return [
            <GridActionsCellItem
              icon={<SaveIcon />}
              label="Save"
              onClick={handleSaveClick(id)}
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
        <Header title="Live" subtitle="Welcome to your Reports" />
      </Box>
      <Box
        m="40px 0 0 0"
        height="75vh"
        sx={{
          "& .MuiDataGrid-root": {
            border: "none",
            "--DataGrid-containerBackground": `transparent !important` // Override the default
          },
          "& .MuiDataGrid-cell": {
            borderBottom: "none"
          },
          "& .name-column--cell": {
            color: colors.greenAccent[300]
          },
          "& .MuiDataGrid-root .MuiDataGrid-columnHeaders": {
            backgroundColor: `${colors.blueAccent[700]} !important`,
            borderBottom: "none"
          },
          "& .MuiDataGrid-columnHeader:last-child, & .MuiDataGrid-cell:last-child":
            {
              borderRight: "none" // Remove border for last column
            },
          "& .MuiDataGrid-virtualScroller": {
            backgroundColor: colors.primary[400]
          },
          "& .MuiDataGrid-footerContainer": {
            borderTop: "none",
            backgroundColor: colors.blueAccent[700]
          },
          "& .MuiCheckbox-root": {
            color: `${colors.greenAccent[200]} !important`
          },
          "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
            color: `${colors.grey[100]} !important`
          }
        }}
      >
        <DataGrid
          rows={updatedRows}
          columns={columns}
          editMode="row"
          rowModesModel={rowModesModel}
          onRowModesModelChange={handleRowModesModelChange}
          slots={{ toolbar: CustomToolbar }}
          pageSizeOptions={[10, 20, 50]}
          pagination
          initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
          getRowId={(row) => row.id}
        />
      </Box>
    </Box>
  );
};

export default Live;

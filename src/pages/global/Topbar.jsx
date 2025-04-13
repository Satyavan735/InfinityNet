/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import {
  Avatar,
  Box,
  Divider,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Tooltip,
  useTheme
} from "@mui/material";
import { useContext } from "react";
import { ColorModeContext, tokens } from "../../theme";
import InputBase from "@mui/material/InputBase";

import {
  FontAwesomeIcon,
  NotificationsRoundedIcon,
  SettingsRoundedIcon,
  faCircleUser,
  LightModeOutlinedIcon,
  DarkModeOutlinedIcon,
  SearchIcon
} from "../../assets/js/icons";
import { useAuth } from "../../api/useAuth";
import { useNavigate } from "react-router-dom";
import { Logout } from "@mui/icons-material";
const Topbar = ({ isCollapsed }) => {
  const { user, logout } = useAuth();
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const navigate = useNavigate(); // Navigation function
  const colorMode = useContext(ColorModeContext);
  //Profile button
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  // Menu item click handler
  const handleMenuClick = (path) => {
    handleClose(); // Close menu
    navigate(path); // Redirect to the selected page
  };
  //Instead of div using box it is same as div it allows write css

  return (
    <>
      <Box
        display="flex"
        justifyContent="space-between"
        p={2}
        position="fixed"
        backgroundColor={
          theme.palette.mode === "dark" ? colors.primary[500] : "#fcfcfc"
        }
        top={0}
        left={isCollapsed ? "80px" : "260px"}
        width={isCollapsed ? "calc(100% - 80px)" : "calc(100% - 260px)"}
        transition="width 0.3s ease"
        zIndex={1000}
      >
        {/* SEARCH BAR */}
        <Box
          display="flex"
          backgroundColor={colors.primary[400]}
          borderRadius="3px"
        >
          {/* InputSection for search */}
          <InputBase sx={{ ml: 2, flex: 1 }} placeholder="Search" />
          <IconButton type="button" sx={{ p: 1 }}>
            <SearchIcon />
          </IconButton>
        </Box>
        {/* ICONS */}
        <Box display="flex">
          <IconButton onClick={colorMode.toggleColorMode}>
            {theme.palette.mode === "dark" ? (
              <DarkModeOutlinedIcon />
            ) : (
              <LightModeOutlinedIcon />
            )}
          </IconButton>
          <IconButton>
            <NotificationsRoundedIcon />
          </IconButton>
          <IconButton>
            <SettingsRoundedIcon />
          </IconButton>

          <Tooltip title="Account settings">
            <IconButton
              onClick={handleClick}
              aria-controls={open ? "account-menu" : undefined}
              aria-haspopup="true"
              aria-expanded={open ? "true" : undefined}
            >
              <FontAwesomeIcon icon={faCircleUser} />
            </IconButton>
          </Tooltip>

          <Menu
            anchorEl={anchorEl}
            id="account-menu"
            open={open}
            onClose={handleClose}
            onClick={handleClose}
            slotProps={{
              paper: {
                elevation: 0,
                sx: {
                  width: "200px",
                  overflow: "visible",
                  filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                  mt: 1.5,
                  "& .MuiAvatar-root": {
                    width: 32,
                    height: 32,
                    ml: -0.5,
                    mr: 1
                  },
                  "&::before": {
                    content: '""',
                    display: "block",
                    position: "absolute",
                    top: 0,
                    right: 14,
                    width: 10,
                    height: 10,
                    bgcolor: "background.paper",
                    transform: "translateY(-50%) rotate(45deg)",
                    zIndex: 0
                  }
                }
              }
            }}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
          >
            <MenuItem onClick={() => handleMenuClick("/admin/profile")}>
              <Avatar /> Profile
            </MenuItem>

            <Divider />

            <MenuItem onClick={logout}>
              <ListItemIcon>
                <Logout fontSize="small" />
              </ListItemIcon>
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Box>
    </>
  );
};

export default Topbar;

/* eslint-disable no-unused-vars */
import {
  Avatar,
  Button,
  Divider,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Tooltip
} from "@mui/material";
import React, { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../api/useAuth";

import { Logout, PersonAdd, Settings } from "@mui/icons-material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPerson, faUser } from "@fortawesome/free-solid-svg-icons";

const TopbarCustomer = () => {
  const { user, logout } = useAuth();
  const location = useLocation(); // Get current route
  const navigate = useNavigate(); // Navigation function
  // Check if any dropdown item is active
  const isDropdownActive =
    location.pathname.startsWith("/customer/pricing") ||
    location.pathname.startsWith("/customer/active-plan") ||
    location.pathname.startsWith("/customer/upgrade-plan");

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
  return (
    <>
      <header
        id="header"
        className="header d-flex align-items-center fixed-top"
      >
        <div className="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
          <a href="index.html" className="logo d-flex align-items-center">
            {/* <!-- Uncomment the line below if you also wish to use an image logo -->*/}
            <img src="/images/Infinity Net Main Logo Dark.svg" alt="Logo" />
            {/* <h1 className="sitename">Moderna</h1> */}
          </a>

          <nav id="navmenu" className="navmenu">
            <ul>
              {user ? (
                <>
                  <li>
                    <NavLink
                      to="/customer/"
                      className={({ isActive }) =>
                        isActive && !isDropdownActive ? "active" : ""
                      }
                    >
                      Dashboard
                    </NavLink>
                  </li>
                  {/* pricing */}
                  <li
                    className={`dropdown ${isDropdownActive ? "active" : ""}`}
                  >
                    <NavLink to="/customer/pricing">
                      <span>Internet Plans & Pricing</span>
                      <i className="bi bi-chevron-down toggle-dropdown"></i>
                    </NavLink>
                    <ul>
                      <li>
                        <NavLink to="/customer/pricing">All</NavLink>
                      </li>

                      <li>
                        <NavLink to="/customer/active-plan">
                          Active Plan
                        </NavLink>
                      </li>
                      <li>
                        <NavLink to="/customer/upgrade-plan">
                          Upgrade Plan
                        </NavLink>
                      </li>
                    </ul>
                  </li>
                  {/* Billing */}
                  <li
                    className={`dropdown ${isDropdownActive ? "active" : ""}`}
                  >
                    <NavLink to="/customer/invoices">
                      <span>Billing</span>
                      <i className="bi bi-chevron-down toggle-dropdown"></i>
                    </NavLink>
                    <ul>
                      <li>
                        <NavLink to="/customer/invoices">Invoice</NavLink>
                      </li>

                      <li>
                        <NavLink to="/customer/transaction-log">
                          Transaction Log
                        </NavLink>
                      </li>
                      <li>
                        <NavLink to="/customer/recharge-history">
                          Recharge History
                        </NavLink>
                      </li>
                      <li>
                        <NavLink to="/customer/pay-bills">Pay Bills</NavLink>
                      </li>
                    </ul>
                  </li>
                  {/* Internet Help & Complaints */}
                  <li
                    className={`dropdown ${isDropdownActive ? "active" : ""}`}
                  >
                    <NavLink to="/customer/complaints">
                      <span>Internet Help & Complaints</span>
                      <i className="bi bi-chevron-down toggle-dropdown"></i>
                    </NavLink>
                    <ul>
                      <li>
                        <NavLink to="/customer/complaints">All </NavLink>
                      </li>

                      <li>
                        <NavLink to="/customer/report-issue">
                          Report a Connectivity Issue
                        </NavLink>
                      </li>
                      <li>
                        <NavLink to="/customer/track-status">
                          Track Status
                        </NavLink>
                      </li>
                    </ul>
                  </li>
                  {/* contact */}
                  <li>
                    <NavLink
                      to="/customer/contact"
                      className={({ isActive }) =>
                        isActive && !isDropdownActive ? "active" : ""
                      }
                    >
                      Contact
                    </NavLink>
                  </li>
                  {/* FTP Servers */}
                  <li>
                    <NavLink
                      to="/customer/ftp-server"
                      className={({ isActive }) =>
                        isActive && !isDropdownActive ? "active" : ""
                      }
                    >
                      FTP Server
                    </NavLink>
                  </li>

                  <Tooltip title="Account settings">
                    <IconButton
                      onClick={handleClick}
                      size="small"
                      sx={{ ml: 2 }}
                      aria-controls={open ? "account-menu" : undefined}
                      aria-haspopup="true"
                      aria-expanded={open ? "true" : undefined}
                    >
                      <Avatar
                        src="/static/images/avatar/1.jpg"
                        sx={{ width: 37, height: 37 }}
                      ></Avatar>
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
                    <MenuItem
                      onClick={() => handleMenuClick("/customer/profile")}
                    >
                      <Avatar /> Profile
                    </MenuItem>

                    <Divider />

                    <MenuItem
                      onClick={() => handleMenuClick("/customer/settings")}
                    >
                      <ListItemIcon>
                        <Settings fontSize="small" />
                      </ListItemIcon>
                      Settings
                    </MenuItem>
                    <MenuItem onClick={logout}>
                      <ListItemIcon>
                        <Logout fontSize="small" />
                      </ListItemIcon>
                      Logout
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <>
                  <li>
                    <NavLink
                      to="/"
                      className={({ isActive }) => (isActive ? "active" : "")}
                    >
                      Home
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/about"
                      className={({ isActive }) => (isActive ? "active" : "")}
                    >
                      About
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/services"
                      className={({ isActive }) => (isActive ? "active" : "")}
                    >
                      Services
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/features"
                      className={({ isActive }) => (isActive ? "active" : "")}
                    >
                      Features
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/pricing"
                      className={({ isActive }) => (isActive ? "active" : "")}
                    >
                      Pricing
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/contact"
                      className={({ isActive }) => (isActive ? "active" : "")}
                    >
                      Contact
                    </NavLink>
                  </li>

                  <li>
                    <Button
                      variant="outlined"
                      component={NavLink}
                      id="btn-get-started"
                      to="/login"
                    >
                      Get Started
                    </Button>
                  </li>
                </>
              )}
            </ul>
            <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
          </nav>
        </div>
      </header>
    </>
  );
};

export default TopbarCustomer;

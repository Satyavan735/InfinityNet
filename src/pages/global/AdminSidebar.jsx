import React, { useState } from "react";
import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import {
  Box,
  Divider,
  IconButton,
  Tooltip,
  Typography,
  useTheme
} from "@mui/material";
import { Link } from "react-router-dom";
import { tokens } from "../../theme";

import {
  FontAwesomeIcon,
  faHouse,
  faServer,
  faEthernet,
  faAddressBook,
  faTriangleExclamation,
  HomeRoundedIcon,
  HomeOutlinedIcon,
  MenuOutlinedIcon,
  PeopleAltRoundedIcon,
  CellTowerRoundedIcon,
  ManageAccountsRoundedIcon,
  SupportAgentRoundedIcon,
  MonitorHeartRoundedIcon,
  faFileInvoiceDollar,
  faShareFromSquare,
  SignalWifiStatusbarConnectedNoInternet4RoundedIcon,
  ArchiveRoundedIcon,
  faWallet,
  faBell,
  faInbox,
  faPaperPlane,
  MarkUnreadChatAltRoundedIcon,
  faMoneyCheckDollar,
  faReceipt,
  faScrewdriverWrench,
  faTachographDigital,
  faUserTie,
  AddBusinessRoundedIcon,
  DnsRoundedIcon,
  faUsersGear,
  faIdCard,
  faChartPie
} from "../../assets/js/icons"; // Import globally
import { useAuth } from "../../api/useAuth";
// function to generate MenuItem Dynamic
const Item = ({ title, to, icon, selected, setSelected, isCollapsed }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Tooltip
      title={isCollapsed ? title : ""}
      placement="right"
      disableInteractive
      slotProps={{
        tooltip: {
          sx: {
            fontSize: "1rem",
            padding: "7px 10px",
            zIndex: 500 // Lower than navbar (1000)
          }
        }
      }}
    >
      <span>
        <MenuItem
          active={selected === title}
          style={{
            color: colors.grey[100],
            transition: "background 0.3s ease"
          }}
          onClick={() => setSelected(title)}
          icon={icon}
          component={<Link to={to} />}
        >
          {!isCollapsed && title}
        </MenuItem>
      </span>
    </Tooltip>
  );
};

//function to generate tooltip for submenu
const TooltipIcon = ({ title, icon, isCollapsed }) => (
  <Tooltip
    title={isCollapsed ? title : ""}
    placement="right"
    disableInteractive
    slotProps={{
      tooltip: {
        sx: {
          fontSize: "1rem",
          padding: "7px 10px",
          zIndex: 999 // Adjust if needed
        }
      }
    }}
  >
    {/* Using Box ensures the icon remains positioned correctly */}
    <Box display="flex" alignItems="center">
      {icon}
    </Box>
  </Tooltip>
);

const AdminSidebar = ({ isCollapsed, setIsCollapsed }) => {
  const { user } = useAuth();
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const isLightMode = theme.palette.mode === "light";
  //const [isCollapsed, setIsCollapsed] = useState(false);
  const [selected, setSelected] = useState("Dashboard");

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        "& .ps-sidebar-container": {
          background: `${colors.primary[400]} !important`,
          width: isCollapsed ? "80px" : "260px",
          transition: "width 0.3s ease",

          minHeight: "100vh"
        },
        "& .ps-menu-button": {
          padding: "8px 20px !important",
          color:
            theme.palette.mode === "dark"
              ? `${colors.grey[100]} !important`
              : "#333 !important",
          background: "transparent !important"
        },
        "& .ps-menu-button:hover": {
          color: "#868dfb !important",
          background: "transparent !important"
        },
        "& .ps-menu-button.ps-active": {
          color: "#6870fa !important"
        },
        "& .ps-submenu-content": {
          background: isLightMode
            ? `#F8F8F8 !important`
            : `${colors.primary[600]} !important`,
          ...(theme.palette.mode === "dark" && {
            color: colors.grey[100] + " !important"
          }) // Apply text color only in dark mode
        }
      }}
    >
      <Sidebar collapsed={isCollapsed}>
        {/* HEADER (Fixed) */}
        <Box
          sx={{
            position: "fixed",
            top: 0,
            width: isCollapsed ? "80px" : "260px",
            transition: "width 0.3s ease",
            zIndex: 1000,
            background: colors.primary[400],
            padding: "10px 0"
          }}
        >
          <Menu>
            <MenuItem
              onClick={() => setIsCollapsed(!isCollapsed)}
              icon={isCollapsed ? <MenuOutlinedIcon /> : undefined}
              style={{ margin: "10px 0 20px 0", color: colors.grey[100] }}
            >
              {!isCollapsed && (
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  ml="15px"
                >
                  {/* <Typography variant="h3" color={colors.grey[100]}>
                    INFINITY-NET
                  </Typography> */}

                  <img
                    src="/images/Infinity Net Main Logo White.svg"
                    alt="logo"
                    style={{
                      width: "9.3rem",
                      height: "auto",
                      marginBottom: "1rem",
                      marginLeft: 0
                    }}
                  />

                  <IconButton onClick={() => setIsCollapsed(!isCollapsed)}>
                    <MenuOutlinedIcon />
                  </IconButton>
                </Box>
              )}
            </MenuItem>

            {/* User Profile */}
            {!isCollapsed && (
              <Box mb="15px" textAlign="center">
                <img
                  alt="admin-profile"
                  width="80px"
                  height="80px"
                  // src={`/images/user.png`}
                  src={`https://bootdey.com/img/Content/avatar/avatar7.png`}
                  style={{
                    cursor: "pointer",
                    borderRadius: "50%",
                    marginLeft: 0
                  }}
                />
                <Typography
                  variant="h2"
                  color={colors.grey[100]}
                  fontWeight="bold"
                  sx={{ mt: 1 }}
                >
                  {user.user_data.name}
                </Typography>
                <Typography variant="h5" color={colors.greenAccent[500]}>
                  {user.user_data.email}
                </Typography>
              </Box>
            )}
          </Menu>
        </Box>

        {/* MENU CONTENT  */}
        <Box
          sx={{
            mt: isCollapsed ? "160px" : "270px",
            transition: "margin-top 0.3s ease",
            paddingBottom: "10px",
            flexGrow: 1,
            overflow: "hidden", // Enables scrolling inside sidebar
            maxHeight: isCollapsed ? "68vh" : "56vh", // Use vh for dynamic height
            minHeight: "50vh", // Prevents it from becoming too small on small screens
            display: "flex",
            flexDirection: "column",
            "&:hover": {
              overflowY: "auto" // Enable scrollbar only on hover
            },
            ...(isCollapsed && {
              "&::-webkit-scrollbar": {
                width: "5px" // Apply only when collapsed
              }
            })
          }}
        >
          <Menu>
            {/* Dashboard */}
            <Item
              title="Dashboard"
              to="/admin/"
              icon={<FontAwesomeIcon icon={faHouse} />}
              selected={selected}
              setSelected={setSelected}
              isCollapsed={isCollapsed} // Pass this to enable tooltips
            />
            {/* Server */}
            <SubMenu
              label="Server"
              icon={
                <TooltipIcon
                  title="Server"
                  icon={<FontAwesomeIcon icon={faServer} />}
                  isCollapsed={isCollapsed}
                />
              }
            >
              <Item
                title="Live"
                to="/admin/live"
                icon={<CellTowerRoundedIcon />}
                selected={selected}
                setSelected={setSelected}
              />
              <Item
                title="PPPoE Secret"
                to="/admin/pppoe-secret"
                icon={<FontAwesomeIcon icon={faEthernet} />}
                selected={selected}
                setSelected={setSelected}
              />
            </SubMenu>
            {/* Customer */}

            <SubMenu
              label="Customer"
              icon={
                <TooltipIcon
                  title="Customer"
                  icon={<PeopleAltRoundedIcon />}
                  isCollapsed={isCollapsed}
                />
              }
            >
              <Item
                title="All Customer Details"
                to="/admin/customer-details"
                icon={<FontAwesomeIcon icon={faAddressBook} />}
                selected={selected}
                setSelected={setSelected}
              />
              <Item
                title="Manage Customer"
                to="/admin/manage-customer"
                icon={<ManageAccountsRoundedIcon />}
                selected={selected}
                setSelected={setSelected}
              />
            </SubMenu>
            {/* Service Issues */}
            <SubMenu
              label="Service Issues"
              icon={
                <TooltipIcon
                  title="Service Issues"
                  icon={<SignalWifiStatusbarConnectedNoInternet4RoundedIcon />}
                  isCollapsed={isCollapsed}
                />
              }
            >
              <Item
                title="All Reported Issues"
                to="/admin/all-reported-issues"
                icon={<FontAwesomeIcon icon={faTriangleExclamation} />}
                selected={selected}
                setSelected={setSelected}
              />
              <Item
                title="Staff Allocation"
                to="/admin/staff-allocation"
                icon={<SupportAgentRoundedIcon />}
                selected={selected}
                setSelected={setSelected}
              />
              <Item
                title="Troubleshooting Status"
                to="/admin/troubleshooting-status"
                icon={<MonitorHeartRoundedIcon />}
                selected={selected}
                setSelected={setSelected}
              />
            </SubMenu>
            <Divider sx={{ backgroundColor: colors.grey[700], mx: 2, my: 1 }} />
            {/* Billing */}
            <Typography
              variant="h6"
              color={colors.grey[300]}
              sx={{ m: "15px 0 5px 20px" }}
            >
              Billing
            </Typography>
            <Item
              title="Invoices Balances"
              to="/admin/invoices-balances"
              icon={<FontAwesomeIcon icon={faFileInvoiceDollar} />}
              selected={selected}
              setSelected={setSelected}
              isCollapsed={isCollapsed} // Pass this to enable tooltips
            />

            {/* Income & Expense */}
            <Typography
              variant="h6"
              color={colors.grey[300]}
              sx={{ m: "15px 0 5px 20px" }}
            >
              Income & Expense
            </Typography>
            <Item
              title="Income"
              to="/admin/income"
              icon={<ArchiveRoundedIcon />}
              selected={selected}
              setSelected={setSelected}
              isCollapsed={isCollapsed} // Pass this to enable tooltips
            />
            <Item
              title="Expenses"
              to="/admin/expenses"
              icon={<FontAwesomeIcon icon={faShareFromSquare} />}
              selected={selected}
              setSelected={setSelected}
              isCollapsed={isCollapsed} // Pass this to enable tooltips
            />
            <Item
              title="Staff Invoices"
              to="/admin/staff-invoices"
              icon={<FontAwesomeIcon icon={faWallet} />}
              selected={selected}
              setSelected={setSelected}
              isCollapsed={isCollapsed} // Pass this to enable tooltips
            />
            <Divider sx={{ backgroundColor: colors.grey[700], mx: 2, my: 1 }} />
            {/* Notifications*/}
            <SubMenu
              label="Notifications"
              icon={
                <TooltipIcon
                  title="Notifications"
                  icon={<FontAwesomeIcon icon={faBell} />}
                  isCollapsed={isCollapsed}
                />
              }
            >
              <Item
                title="Inbox"
                to="/admin/inbox"
                icon={<FontAwesomeIcon icon={faInbox} />}
                selected={selected}
                setSelected={setSelected}
              />
              <Item
                title="Outbox"
                to="/admin/outbox"
                icon={<FontAwesomeIcon icon={faPaperPlane} />}
                selected={selected}
                setSelected={setSelected}
              />
              <Item
                title="Balance Reminder"
                to="/admin/balance-reminder"
                icon={<MarkUnreadChatAltRoundedIcon />}
                selected={selected}
                setSelected={setSelected}
              />
            </SubMenu>

            {/* Payment */}
            <Typography
              variant="h6"
              color={colors.grey[300]}
              sx={{ m: "15px 0 5px 20px" }}
            >
              Payment
            </Typography>
            <Item
              title="All Payment Details"
              to="/admin/payment-details"
              icon={<FontAwesomeIcon icon={faMoneyCheckDollar} />}
              selected={selected}
              setSelected={setSelected}
              isCollapsed={isCollapsed} // Pass this to enable tooltips
            />
            <Item
              title="Receipts & Dues"
              to="/admin/receipts-dues"
              icon={<FontAwesomeIcon icon={faReceipt} />}
              selected={selected}
              setSelected={setSelected}
              isCollapsed={isCollapsed} // Pass this to enable tooltips
            />
            {/*Settings */}
            <Typography
              variant="h6"
              color={colors.grey[300]}
              sx={{ m: "15px 0 5px 20px" }}
            >
              Settings
            </Typography>
            <SubMenu
              label="Config"
              icon={
                <TooltipIcon
                  title="Config"
                  icon={<FontAwesomeIcon icon={faScrewdriverWrench} />}
                  isCollapsed={isCollapsed}
                />
              }
            >
              <Item
                title="Company Details"
                to="/admin/company-details"
                icon={<AddBusinessRoundedIcon />}
                selected={selected}
                setSelected={setSelected}
              />
              <Item
                title="Admin Details"
                to="/admin/admin-details"
                icon={<FontAwesomeIcon icon={faUserTie} />}
                selected={selected}
                setSelected={setSelected}
              />
              <Item
                title="Manage Internet Plans"
                to="/admin/manage-internet-plans"
                icon={<FontAwesomeIcon icon={faTachographDigital} />}
                selected={selected}
                setSelected={setSelected}
              />
            </SubMenu>
            <SubMenu
              label="User Portal"
              icon={
                <TooltipIcon
                  title="User Portal"
                  icon={<FontAwesomeIcon icon={faUsersGear} />}
                  isCollapsed={isCollapsed}
                />
              }
            >
              <Item
                title="Server Details"
                to="/admin/server-details"
                icon={<DnsRoundedIcon />}
                selected={selected}
                setSelected={setSelected}
              />
              <Item
                title="Staff Details"
                to="/admin/staff-details"
                icon={<FontAwesomeIcon icon={faIdCard} />}
                selected={selected}
                setSelected={setSelected}
              />
            </SubMenu>
            <Divider sx={{ backgroundColor: colors.grey[700], mx: 2, my: 1 }} />

            {/* Reports */}
            <Item
              title="Reports"
              to="/admin/reports"
              icon={<FontAwesomeIcon icon={faChartPie} />}
              selected={selected}
              setSelected={setSelected}
              isCollapsed={isCollapsed} // Pass this to enable tooltips
            />
          </Menu>
        </Box>

        {/* FOOTER (Fixed) */}
        <Box
          sx={{
            mt: "auto", // Push footer to the bottom of the sidebar
            width: isCollapsed ? "80px" : "260px",
            transition: "width 0.3s ease",
            background: colors.primary[400],
            padding: "10px 0",
            textAlign: "center"
          }}
        >
          <Typography
            variant="body2"
            color={colors.grey[300]}
            textAlign="center"
            py={1}
            mr={2}
          >
            2025 INFINITY-NET
          </Typography>
        </Box>
      </Sidebar>
    </Box>
  );
};

export default AdminSidebar;

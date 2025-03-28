import React, { useEffect, useState } from "react";

import { ColorModeContext, useMode } from "./theme";
import { CssBaseline, ThemeProvider } from "@mui/material";
import Topbar from "./pages/global/Topbar";
import { Route, Routes } from "react-router-dom";
import AdminSidebar from "./pages/global/AdminSidebar";
import Dashboard from "./pages/dashboard/Dashboard";
import Live from "./pages/server/Live";
import PPPoESecret from "./pages/server/PPPoESecret";
import AllCustomerDetails from "./pages/customer/AllCustomerDetails";
import ManageCustomer from "./pages/customer/ManageCustomer";
import AllReportedIssues from "./pages/service-issues/AllReportedIssues";
import StaffAllocation from "./pages/service-issues/StaffAllocation";
import TroubleshootingStatus from "./pages/service-issues/TroubleshootingStatus";
import InvoicesBalances from "./pages/billing/InvoicesBalances";
import Income from "./pages/income-expense/Income";
import Expenses from "./pages/income-expense/Expenses";
import StaffInvoices from "./pages/income-expense/StaffInvoices";
import Inbox from "./pages/notifications/Inbox";
import Outbox from "./pages/notifications/Outbox";
import BalanceReminder from "./pages/notifications/BalanceReminder";
import AllPaymentDetails from "./pages/payment/AllPaymentDetails";
import ReceiptsDues from "./pages/payment/ReceiptsDues";
import CompanyDetails from "./pages/settings/config/CompanyDetails";
import AdminDetails from "./pages/settings/config/AdminDetails";
import ManageInternetPlans from "./pages/settings/config/ManageInternetPlans";
import ServerDetails from "./pages/settings/user-portal/ServerDetails";
import StaffDetails from "./pages/settings/user-portal/StaffDetails";
import Reports from "./pages/reports/Reports";
import "./assets/js/icons";
import Login from "./pages/form/Login";
import { StyledEngineProvider } from "@mui/material/styles";

const App = () => {
  const [theme, colorMode] = useMode();
  const [isCollapsed, setIsCollapsed] = useState(false);
  useEffect(() => {
    // Set background color based on theme mode
    document.body.style.backgroundColor =
      theme.palette.mode === "dark" ? "#141b2d" : "#fff";

    // Ensure text color is appropriate
    document.body.style.color = theme.palette.mode === "dark" ? "#fff" : "#000";

    return () => {
      // Reset to default when component unmounts
      document.body.style.backgroundColor = "#fff"; // Ensures default white background
      document.body.style.color = "#000";
    };
  }, [theme.palette.mode]);
  return (
    <>
      <ColorModeContext.Provider value={colorMode}>
        <StyledEngineProvider injectFirst>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <div className="app">
              <AdminSidebar
                isCollapsed={isCollapsed}
                setIsCollapsed={setIsCollapsed}
              />

              <main className={`content ${isCollapsed ? "collapsed" : ""}`}>
                <Topbar isCollapsed={isCollapsed} />

                <div className="main-content">
                  <Routes>
                    <Route index element={<Dashboard />} />
                    <Route path="/live" element={<Live />} />
                    <Route path="/pppoe-secret" element={<PPPoESecret />} />
                    <Route
                      path="/customer-details"
                      element={<AllCustomerDetails />}
                    />
                    <Route
                      path="/manage-customer"
                      element={<ManageCustomer />}
                    />
                    <Route
                      path="/all-reported-issues"
                      element={<AllReportedIssues />}
                    />
                    <Route
                      path="/staff-allocation"
                      element={<StaffAllocation />}
                    />
                    <Route
                      path="/troubleshooting-status"
                      element={<TroubleshootingStatus />}
                    />
                    <Route
                      path="/invoices-balances"
                      element={<InvoicesBalances />}
                    />
                    <Route path="/income" element={<Income />} />
                    <Route path="/expenses" element={<Expenses />} />
                    <Route path="/staff-invoices" element={<StaffInvoices />} />
                    <Route path="/inbox" element={<Inbox />} />
                    <Route path="/outbox" element={<Outbox />} />
                    <Route
                      path="/balance-reminder"
                      element={<BalanceReminder />}
                    />
                    <Route
                      path="/payment-details"
                      element={<AllPaymentDetails />}
                    />
                    <Route path="/receipts-dues" element={<ReceiptsDues />} />
                    <Route path="/admin-details" element={<AdminDetails />} />
                    <Route
                      path="/company-details"
                      element={<CompanyDetails />}
                    />
                    <Route
                      path="/manage-internet-plans"
                      element={<ManageInternetPlans />}
                    />
                    <Route path="/server-details" element={<ServerDetails />} />
                    <Route path="/staff-details" element={<StaffDetails />} />
                    <Route path="/reports" element={<Reports />} />
                  </Routes>
                </div>
              </main>
            </div>
          </ThemeProvider>
        </StyledEngineProvider>
      </ColorModeContext.Provider>
    </>
  );
};

export default App;

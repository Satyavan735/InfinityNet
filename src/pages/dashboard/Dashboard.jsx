/* eslint-disable no-unused-vars */
import {
  Box,
  Grid,
  Paper,
  Typography,
  CircularProgress,
  Card,
  CardContent,
  Divider
} from "@mui/material";
import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import { useAuth } from "../../api/useAuth";
import {
  networkConnectionService,
  packageService,
  billingService,
  serverService,
  incomeService,
  expenseService,
  staffService
} from "../../api/api";

const Dashboard = () => {
  const { logout } = useAuth();
  const [stats, setStats] = useState({
    connections: 0,
    activeUsers: 0,
    customers: 0,
    packages: 0,
    invoices: 0,
    servers: 0,
    todayIncome: 0,
    todayExpense: 0,
    loading: true
  });
  const [serverData, setServerData] = useState([]);
  const [recentBilling, setRecentBilling] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch all data in parallel
        const [
          connectionsRes,
          packagesRes,
          billingRes,
          serversRes,
          incomeRes,
          expenseRes,
          staffRes
        ] = await Promise.all([
          networkConnectionService.getAllConnection(),
          packageService.getAllPackages(),
          billingService.getAllBillingDetails(),
          serverService.getAllServers(),
          incomeService.getAllIncome(),
          expenseService.getAllExpense(),
          staffService.getAllStaff()
        ]);

        // Calculate today's date
        const today = new Date().toISOString().split("T")[0];

        // Helper to extract just the date part
        const getDateOnly = (isoDate) => isoDate.split("T")[0];
        // Calculate today's income and expense
        const todayIncome = incomeRes.data.reduce((sum, income) => {
          return getDateOnly(income.date) === today ? sum + income.amount : sum;
        }, 0);

        const todayExpense = expenseRes.data.reduce((sum, expense) => {
          return getDateOnly(expense.date) === today
            ? sum + expense.amount
            : sum;
        }, 0);

        // Count active users (assuming status 'active')
        const activeUsers = connectionsRes.data.filter(
          (conn) => conn.status === "Active"
        ).length;

        setStats({
          connections: connectionsRes.data.length,
          activeUsers,
          customers: connectionsRes.data.length, // Assuming staff data includes customer count
          packages: packagesRes.data.length,
          invoices: billingRes.data.length,
          servers: serversRes.data.length,
          todayIncome,
          todayExpense: todayExpense,
          loading: false
        });

        // Get top 5 servers
        setServerData(serversRes.data.slice(0, 5));

        // Get recent 5 billing records
        setRecentBilling(billingRes.data.slice(0, 5));
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
        setStats((prev) => ({ ...prev, loading: false }));
      }
    };

    fetchDashboardData();
  }, []);

  const StatCard = ({ title, value, icon, color }) => (
    <Grid item xs={12} sm={6} md={4} lg={2}>
      <Paper
        elevation={3}
        sx={{ p: 2, backgroundColor: color || "background.paper" }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" color="textSecondary">
            {title}
          </Typography>
          {icon}
        </Box>
        <Typography variant="h4" sx={{ mt: 1 }}>
          {stats.loading ? <CircularProgress size={24} /> : value}
        </Typography>
      </Paper>
    </Grid>
  );

  return (
    <Box m="20px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="DASHBOARD" subtitle="Welcome to your admin dashboard" />
      </Box>

      {stats.loading ? (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="60vh"
        >
          <CircularProgress size={80} />
        </Box>
      ) : (
        <>
          {/* Statistics Cards */}
          <Grid container spacing={3} sx={{ mt: 2 }}>
            <StatCard
              title="Total Connections"
              value={stats.connections}
              color="#e3f2fd"
            />
            <StatCard
              title="Active Users"
              value={stats.activeUsers}
              color="#e8f5e9"
            />
            <StatCard
              title="Total Customers"
              value={stats.customers}
              color="#fff3e0"
            />
            <StatCard
              title="Available Packages"
              value={stats.packages}
              color="#f3e5f5"
            />
            <StatCard
              title="Total Invoices"
              value={stats.invoices}
              color="#e0f7fa"
            />
            <StatCard title="Servers" value={stats.servers} color="#ffebee" />
          </Grid>

          {/* Second Row - Financial Overview */}
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <Card elevation={3}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Financial Overview
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Paper
                        elevation={0}
                        sx={{ p: 2, backgroundColor: "#e8f5e9" }}
                      >
                        <Typography variant="subtitle2">
                          Today's Income
                        </Typography>
                        <Typography variant="h5" sx={{ mt: 1 }}>
                          ₹{stats.todayIncome.toLocaleString()}
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6}>
                      <Paper
                        elevation={0}
                        sx={{ p: 2, backgroundColor: "#ffebee" }}
                      >
                        <Typography variant="subtitle2">
                          Today's Expense
                        </Typography>
                        <Typography variant="h5" sx={{ mt: 1 }}>
                          ₹{stats.todayExpense.toLocaleString()}
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card elevation={3}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Server Details
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  {serverData.length > 0 ? (
                    <Box sx={{ overflow: "auto" }}>
                      <table
                        style={{ width: "100%", borderCollapse: "collapse" }}
                      >
                        <thead>
                          <tr style={{ backgroundColor: "#f5f5f5" }}>
                            <th
                              style={{
                                padding: "8px",
                                textAlign: "left",
                                borderBottom: "1px solid #ddd"
                              }}
                            >
                              Name
                            </th>
                            <th
                              style={{
                                padding: "8px",
                                textAlign: "left",
                                borderBottom: "1px solid #ddd"
                              }}
                            >
                              IP
                            </th>
                            <th
                              style={{
                                padding: "8px",
                                textAlign: "left",
                                borderBottom: "1px solid #ddd"
                              }}
                            >
                              Server Type
                            </th>
                            <th
                              style={{
                                padding: "8px",
                                textAlign: "left",
                                borderBottom: "1px solid #ddd"
                              }}
                            >
                              Status
                            </th>
                            <th
                              style={{
                                padding: "8px",
                                textAlign: "left",
                                borderBottom: "1px solid #ddd"
                              }}
                            >
                              Uptime
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {serverData.map((server, index) => (
                            <tr
                              key={index}
                              style={{ borderBottom: "1px solid #eee" }}
                            >
                              <td style={{ padding: "8px" }}>
                                {server.hostname}
                              </td>
                              <td style={{ padding: "8px" }}>
                                {server.ipaddress}
                              </td>
                              <td style={{ padding: "8px" }}>
                                {server.serverType}
                              </td>
                              <td style={{ padding: "8px" }}>
                                <span
                                  style={{
                                    color:
                                      server.status === "active"
                                        ? "#4caf50"
                                        : "#f44336",
                                    fontWeight: "bold"
                                  }}
                                >
                                  {server.status}
                                </span>
                              </td>
                              <td style={{ padding: "8px" }}>
                                {server.uptime || "N/A"}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </Box>
                  ) : (
                    <Typography variant="body2" color="textSecondary">
                      No server data available
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Third Row - Recent Activity */}
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <Card elevation={3}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Recent Billing Activity
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Box sx={{ maxHeight: 300, overflow: "auto" }}>
                    {recentBilling.map((bill, index) => (
                      <Box
                        key={index}
                        sx={{
                          p: 1,
                          mb: 1,
                          backgroundColor:
                            index % 2 === 0 ? "#f5f5f5" : "white",
                          borderRadius: 1
                        }}
                      >
                        <Typography variant="body2">
                          Invoice #{bill.invoice_id} - {bill.customer_name} - ₹
                          {bill.amount} - {bill.payment_status}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </>
      )}
    </Box>
  );
};

export default Dashboard;

/* eslint-disable no-unused-vars */
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CircularProgress,
  Button
} from "@mui/material";
import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import { Bar, Pie, Line } from "react-chartjs-2";
import {
  networkConnectionService,
  billingService,
  incomeService,
  serverService,
  staffService
} from "../../api/api";

// Register ChartJS components
ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);

const Reports = () => {
  const [chartData, setChartData] = useState({
    customers: [],
    connections: [],
    invoices: [],
    income: [],
    servers: [],
    loading: true,
    error: null
  });

  useEffect(() => {
    const fetchReportData = async () => {
      try {
        // Fetch all data with proper error handling for each request
        const [
          customersRes,
          connectionsRes,
          invoicesRes,
          incomeRes,
          serversRes
        ] = await Promise.all([
          staffService.getAllStaff().catch((e) => ({ data: [] })), // Fallback if fails
          networkConnectionService
            .getAllConnection()
            .catch((e) => ({ data: [] })),
          billingService.getAllBillingDetails().catch((e) => ({ data: [] })),
          incomeService.getAllIncome().catch((e) => ({ data: [] })),
          serverService.getAllServers().catch((e) => ({ data: [] }))
        ]);

        // Process data for charts
        const monthlyIncome = processMonthlyData(incomeRes?.data || []);
        const connectionStatus = processConnectionStatus(
          connectionsRes?.data || []
        );
        const serverDistribution = processServerData(serversRes?.data || []);
        const customerGrowth = processCustomerGrowth(
          connectionsRes?.data || []
        );

        setChartData({
          customers: connectionsRes?.data || [],
          connections: connectionsRes?.data || [],
          invoices: invoicesRes?.data || [],
          income: incomeRes?.data || [],
          servers: serversRes?.data || [],
          monthlyIncome,
          connectionStatus,
          serverDistribution,
          customerGrowth,
          loading: false,
          error: null
        });
      } catch (error) {
        console.error("Failed to fetch report data:", error);
        setChartData((prev) => ({
          ...prev,
          loading: false,
          error: "Failed to load report data. Please try again."
        }));
      }
    };

    fetchReportData();
  }, []);

  // Helper functions to process data for charts
  const processMonthlyData = (incomeData = []) => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec"
    ];
    const monthlyTotals = Array(12).fill(0);

    incomeData.forEach((item) => {
      try {
        const date = new Date(item.date);
        const month = date.getMonth();
        monthlyTotals[month] += item.amount || 0;
      } catch (e) {
        console.warn("Invalid date format in income data:", item.date);
      }
    });

    return {
      labels: months,
      data: monthlyTotals
    };
  };

  const processConnectionStatus = (connections = []) => {
    const statusCount = {
      active: 0,
      inactive: 0,
      pending: 0
    };

    connections.forEach((conn) => {
      const status = conn.status?.toLowerCase() || "inactive";
      statusCount[status] = (statusCount[status] || 0) + 1;
    });

    return {
      labels: Object.keys(statusCount),
      data: Object.values(statusCount)
    };
  };

  const processServerData = (servers = []) => {
    const locationCount = {};

    servers.forEach((server) => {
      const location = server.location || "Pune";
      locationCount[location] = (locationCount[location] || 0) + 1;
    });

    return {
      labels: Object.keys(locationCount),
      data: Object.values(locationCount)
    };
  };

  const processCustomerGrowth = (customers = []) => {
    const monthlyGrowth = Array(12).fill(0);
    const currentYear = new Date().getFullYear();

    customers.forEach((customer) => {
      try {
        const date = new Date(
          customer.created_at || customer.date_created || new Date()
        );
        if (date.getFullYear() === currentYear) {
          monthlyGrowth[date.getMonth()]++;
        }
      } catch (e) {
        console.warn("Invalid date format in customer data:", customer);
      }
    });

    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec"
    ];
    return {
      labels: months,
      data: monthlyGrowth
    };
  };

  if (chartData.loading) {
    return (
      <Box m="20px">
        <Header title="Reports" subtitle="Loading report data..." />
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="60vh"
        >
          <CircularProgress size={80} />
        </Box>
      </Box>
    );
  }

  if (chartData.error) {
    return (
      <Box m="20px">
        <Header title="Reports" subtitle="Error loading reports" />
        <Typography color="error" sx={{ mt: 2, mb: 2 }}>
          {chartData.error}
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={() => window.location.reload()}
        >
          Retry
        </Button>
      </Box>
    );
  }

  return (
    <Box m="20px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Reports Dashboard"
          subtitle="Visual analytics of your business data"
        />
      </Box>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {/* Monthly Income Chart */}
        <Grid item xs={12} md={6}>
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Monthly Income
              </Typography>
              {chartData.income.length > 0 ? (
                <Box sx={{ height: 300 }}>
                  <Bar
                    data={{
                      labels: chartData.monthlyIncome.labels,
                      datasets: [
                        {
                          label: "Income (₹)",
                          data: chartData.monthlyIncome.data,
                          backgroundColor: "rgba(75, 192, 192, 0.6)",
                          borderColor: "rgba(75, 192, 192, 1)",
                          borderWidth: 1
                        }
                      ]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        y: {
                          beginAtZero: true,
                          title: { display: true, text: "Amount (₹)" }
                        }
                      }
                    }}
                  />
                </Box>
              ) : (
                <Typography variant="body2" color="textSecondary">
                  No income data available
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Connection Status Pie Chart */}
        <Grid item xs={12} md={6}>
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Network Connection Status
              </Typography>
              {chartData.connections.length > 0 ? (
                <Box sx={{ height: 300 }}>
                  <Pie
                    data={{
                      labels: chartData.connectionStatus.labels,
                      datasets: [
                        {
                          data: chartData.connectionStatus.data,
                          backgroundColor: [
                            "rgba(75, 192, 192, 0.6)",
                            "rgba(255, 99, 132, 0.6)",
                            "rgba(255, 206, 86, 0.6)"
                          ],
                          borderWidth: 1
                        }
                      ]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: { legend: { position: "right" } }
                    }}
                  />
                </Box>
              ) : (
                <Typography variant="body2" color="textSecondary">
                  No connection data available
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Customer Growth Line Chart */}
        <Grid item xs={12} md={6}>
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Customer Growth (Current Year)
              </Typography>
              {chartData.customers.length > 0 ? (
                <Box sx={{ height: 300 }}>
                  <Line
                    data={{
                      labels: chartData.customerGrowth.labels,
                      datasets: [
                        {
                          label: "New Customers",
                          data: chartData.customerGrowth.data,
                          fill: false,
                          backgroundColor: "rgba(153, 102, 255, 0.6)",
                          borderColor: "rgba(153, 102, 255, 1)",
                          tension: 0.1
                        }
                      ]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        y: {
                          beginAtZero: true,
                          title: { display: true, text: "Number of Customers" }
                        }
                      }
                    }}
                  />
                </Box>
              ) : (
                <Typography variant="body2" color="textSecondary">
                  No customer data available
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Server Distribution Pie Chart */}
        <Grid item xs={12} md={6}>
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Server Distribution by Location
              </Typography>
              {chartData.servers.length > 0 ? (
                <Box sx={{ height: 300 }}>
                  <Pie
                    data={{
                      labels: chartData.serverDistribution.labels,
                      datasets: [
                        {
                          data: chartData.serverDistribution.data,
                          backgroundColor: [
                            "rgba(255, 99, 132, 0.6)",
                            "rgba(54, 162, 235, 0.6)",
                            "rgba(255, 206, 86, 0.6)",
                            "rgba(75, 192, 192, 0.6)",
                            "rgba(153, 102, 255, 0.6)"
                          ],
                          borderWidth: 1
                        }
                      ]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: { legend: { position: "right" } }
                    }}
                  />
                </Box>
              ) : (
                <Typography variant="body2" color="textSecondary">
                  No server data available
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Summary Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3} sx={{ backgroundColor: "#e3f2fd" }}>
            <CardContent>
              <Typography variant="h6">Total Customers</Typography>
              <Typography variant="h4">{chartData.customers.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3} sx={{ backgroundColor: "#e8f5e9" }}>
            <CardContent>
              <Typography variant="h6">Active Connections</Typography>
              <Typography variant="h4">
                {
                  chartData.connections.filter((c) => c.status === "Active")
                    .length
                }
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3} sx={{ backgroundColor: "#fff3e0" }}>
            <CardContent>
              <Typography variant="h6">Total Invoices</Typography>
              <Typography variant="h4">{chartData.invoices.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={3} sx={{ backgroundColor: "#f3e5f5" }}>
            <CardContent>
              <Typography variant="h6">Total Servers</Typography>
              <Typography variant="h4">{chartData.servers.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Reports;

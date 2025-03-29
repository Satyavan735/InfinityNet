import { Box } from "@mui/material";
import React from "react";
import Header from "../../components/Header";
import { AuthProvider } from "../../api/AuthProvider";
import { useAuth } from "../../api/useAuth";

const Dashboard = () => {
  const { logout } = useAuth();
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="DASHBOARD" subtitle="Welcome to your dashboard" />
      </Box>
      <p></p>
      <div>
        <h1>Welcome to the App</h1>
        <button onClick={logout}>Logout</button>
      </div>
    </Box>
  );
};

export default Dashboard;

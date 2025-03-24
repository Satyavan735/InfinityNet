import React from "react";
import { AuthProvider } from "../../api/AuthProvider";
import { useAuth } from "../../api/useAuth";
import Header from "../../components/Header";
import { Box } from "@mui/material";
const CustomerDashboard = () => {
  const { logout } = useAuth();
  return (
    <Box m="10px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="CUSTOMER DASHBOARD"
          subtitle="Welcome to your dashboard"
        />
      </Box>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic natus nulla
        quod ut animi praesentium placeat assumenda dolore reiciendis
        consectetur debitis facere, officia saepe sequi deserunt cumque minima
        mollitia dignissimos cupiditate voluptatem aliquid distinctio sint
        tempora? Tempore dicta velit, amet quos suscipit vitae neque, laboriosam
        cum?
      </p>
      <div>
        <h1>Welcome to the App</h1>
        <button onClick={logout}>Logout</button>
      </div>
    </Box>
  );
};

export default CustomerDashboard;

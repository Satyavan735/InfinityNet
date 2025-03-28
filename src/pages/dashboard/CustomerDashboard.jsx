import React from "react";
import { AuthProvider } from "../../api/AuthProvider";
import { useAuth } from "../../api/useAuth";
import Header from "../../components/Header";
import { Box } from "@mui/material";
import NavigationBar from "../Pages_Customer/NavigationBar";
import Footer from "../Pages_Customer/Footer";
import Home from "../Pages_Customer/Home";
import About from "../Pages_Customer/About";
import Features from "../Pages_Customer/About";
import Services from "../Pages_Customer/About";
import Pricing from "../Pages_Customer/About";
import Contact from "../Pages_Customer/About";
import { Outlet, Route, Routes } from "react-router-dom";

const CustomerDashboard = () => {
  const { logout } = useAuth();

  return (
    <Box m="10px 20px 0 20px">
      <NavigationBar />
      <Box>
        <Outlet />
      </Box>
      <Footer />
      <button className="btn btn-danger" onClick={logout}>
        Logout
      </button>
    </Box>
  );
};

export default CustomerDashboard;

/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { AuthProvider } from "../../api/AuthProvider";
import { useAuth } from "../../api/useAuth";
import { Box } from "@mui/material";

import { Outlet, Route, Routes } from "react-router-dom";
import TopbarCustomer from "../../components/TopbarCustomer";
import Footer from "../../components/Footer";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import CustomerEvents from "../../assets/js/CustomerEvents";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const CustomerDashboard = () => {
  const { logout } = useAuth();
  const [loading, setLoading] = useState(true); // Track loading state
  useEffect(() => {
    // Remove 'overflow: hidden' from the body when the component mounts
    document.body.style.overflow = "visible";

    // Simulate loading completion
    const timeout = setTimeout(() => {
      setLoading(false); // Set loading to false
    }, 2000); // Adjust timing as needed

    // Cleanup function
    return () => {
      document.body.style.overflow = "hidden";
      clearTimeout(timeout);
    };
  }, []);

  return (
    <>
      <CustomerEvents /> {/* This will activate all event listeners */}
      <div className="index-page bg-dark">
        <TopbarCustomer />
        <main className="main">
          <Outlet />
        </main>
        <Footer />
        {/* <!-- Scroll Top --> */}
        <a
          href="#"
          id="scroll-top"
          className="scroll-top d-flex align-items-center justify-content-center"
        >
          <FontAwesomeIcon icon={faArrowUp} />
        </a>

        {/* <!-- Preloader --> */}

        {loading && <div id="preloader"></div>}
      </div>
    </>
  );
};

export default CustomerDashboard;

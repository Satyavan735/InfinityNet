import { Button } from "@mui/material";
import React from "react";
import { NavLink } from "react-router-dom";

const TopbarCustomer = () => {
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
            </ul>
            <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
          </nav>
        </div>
      </header>
    </>
  );
};

export default TopbarCustomer;

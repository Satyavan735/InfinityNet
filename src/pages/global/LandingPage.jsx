import React, { useEffect, useState } from "react";
import "../../assets/css/customer_main.css";
import CustomerEvents from "../../assets/js/CustomerEvents";
import TopbarCustomer from "../WebPages/TopbarCustomer";
import Home from "../WebPages/Home";
import {
  AboutUsContent,
  FeaturesContent,
  SectionTitle,
  ServicesContent
} from "../WebPages/ContentSections";
import Footer from "../WebPages/Footer";
import { FontAwesomeIcon, faArrowUp } from "../../assets/js/icons";
import { Outlet } from "react-router-dom";

const LandingPage = () => {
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

export default LandingPage;

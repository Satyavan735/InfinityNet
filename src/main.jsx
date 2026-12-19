/* eslint-disable no-unused-vars */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/form/Login.jsx";
import Register from "./pages/form/Register.jsx";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthProvider } from "./api/AuthProvider.jsx";
import { useAuth } from "./api/useAuth";
import CustomerDashboard from "./pages/dashboard/CustomerDashboard.jsx";
import LandingPage from "./pages/global/LandingPage.jsx";

// Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// AOS (Animate On Scroll)
import "aos/dist/aos.css";
import AOS from "aos";
import "aos/dist/aos.js";

// GLightbox
import "glightbox/dist/css/glightbox.css";
import GLightbox from "glightbox";

// PureCounter
import PureCounter from "@srexi/purecounterjs";

// Swiper
import "swiper/css";
import "swiper/swiper-bundle.css";
import { Swiper, SwiperSlide } from "swiper/react";

// Waypoints
import "waypoints/lib/noframework.waypoints.js";

// ImagesLoaded
import imagesLoaded from "imagesloaded";

// Isotope
import Isotope from "isotope-layout";

// jQuery (if required)
import $ from "jquery";
import "animate.css";

import { StyledEngineProvider } from "@mui/material/styles";

import Home from "./components/Home.jsx";
import AboutUs from "./components/AboutUs.jsx";
import Features from "./components/Features.jsx";
import Services from "./components/Services.jsx";
import PricingPlans from "./components/PricingPlans.jsx";
import Contact from "./components/Contact.jsx";
import Profile from "./components/Profile.jsx";
import ActivePlan from "./components/ActivePlan.jsx";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import UpgradePlan from "./components/UpgradePlan.jsx";
import CustomerInvoice from "./components/CustomerInvoice.jsx";
import RechargeHistory from "./components/RechargeHistory.jsx";
import PayBils from "./components/PayBils.jsx";
import ReportIssue from "./components/ReportIssue.jsx";
import TrackStatus from "./components/TrackStatus.jsx";

import ExpiredPlanBanner from "./pages/global/ExpiredPlanBanner.jsx";
import { PlanNotificationProvider } from "./context/PlanNotificationContext.jsx";

const ProtectedRoute = ({ element, allowedRoles }) => {
  // const { isAuthenticated, loading } = useAuth();
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>; // Show loading while checking auth state
  if (!user) return <Navigate to="/login" replace />;
  // return isAuthenticated ? element : <Navigate to="/login" replace />;
  return allowedRoles.includes(user.role) ? (
    element
  ) : (
    <Navigate to="/login" replace />
  );
};
const Root = () => {
  return (
    <StrictMode>
      <StyledEngineProvider injectFirst>
        <AuthProvider>
          <PlanNotificationProvider>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <ExpiredPlanBanner />
              <BrowserRouter>
                <ToastContainer />
                <Routes>
                  <Route path="/" element={<LandingPage />}>
                    <Route index element={<Home />} />
                    <Route path="about" element={<AboutUs />} />
                    <Route path="features" element={<Features />} />
                    <Route path="services" element={<Services />} />
                    <Route path="pricing" element={<PricingPlans />} />
                    <Route
                      path="contact"
                      element={<Contact className={"section-padding"} />}
                    />
                  </Route>
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  {/*Role-Based Redirection */}
                  <Route
                    path="/admin/*"
                    element={
                      <ProtectedRoute
                        element={<App />}
                        allowedRoles={["ADMIN"]}
                      />
                    }
                  />
                  {/* Customer Dashboard with Nested Routes */}
                  <Route
                    path="/customer/*"
                    element={
                      <ProtectedRoute
                        element={<CustomerDashboard />}
                        allowedRoles={["USER"]}
                      />
                    }
                  >
                    <Route index element={<Home />} />
                    <Route path="about" element={<AboutUs />} />
                    <Route path="features" element={<Features />} />
                    <Route path="services" element={<Services />} />
                    <Route path="pricing" element={<PricingPlans />} />
                    <Route
                      path="contact"
                      element={<Contact className={"section-padding"} />}
                    />
                    <Route path="profile" element={<Profile />} />
                    <Route path="active-plan" element={<ActivePlan />} />
                    <Route path="upgrade-plan" element={<UpgradePlan />} />
                    <Route
                      path="customer-invoices"
                      element={<CustomerInvoice />}
                    />

                    <Route
                      path="recharge-history"
                      element={<RechargeHistory />}
                    />
                    <Route path="pay-bills" element={<PayBils />} />
                    <Route path="report-issue" element={<ReportIssue />} />
                    <Route path="track-status" element={<TrackStatus />} />
                  </Route>
                  {/* Default Route Handling */}
                  {/* <Route path="/" element={<RedirectBasedOnRole />} /> */}

                  {/*              <Route path="/*" element={<ProtectedRoute element={<App />} />} /> */}
                </Routes>
              </BrowserRouter>
            </LocalizationProvider>
          </PlanNotificationProvider>
        </AuthProvider>
      </StyledEngineProvider>
    </StrictMode>
  );
};
export default Root;

// const RedirectBasedOnRole = () => {
//   const { user } = useAuth();
//   if (!user) return <Navigate to="/login" replace />;
//   return user.role === "ADMIN" ? (
//     <Navigate to="/admin" replace />
//   ) : (
//     <Navigate to="/customer" replace />
//   );
// };

// Prevent multiple createRoot() calls
const container = document.getElementById("root");

// Check if root already exists
if (!container.__root) {
  container.__root = createRoot(container);
}

// Use existing root to render
container.__root.render(<Root />);

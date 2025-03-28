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
// import Home from "./pages/Pages_Customer/Home.jsx";
// import About from "./pages/Pages_Customer/About.jsx";
// import Features from "./pages/Pages_Customer/Features.jsx";
// import Services from "./pages/Pages_Customer/Services.jsx";
import Pricing from "./pages/Pages_Customer/Pricing.jsx";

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
import AboutUs from "./pages/WebPages/AboutUs.jsx";
import Home from "./pages/WebPages/Home.jsx";
import Features from "./pages/WebPages/Features.jsx";
import Services from "./pages/WebPages/Services.jsx";
import About from "./pages/Pages_Customer/About.jsx";
import PricingPlans from "./pages/WebPages/PricingPlans.jsx";
import Contact from "./pages/WebPages/Contact.jsx";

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
                  <ProtectedRoute element={<App />} allowedRoles={["ADMIN"]} />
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
                {/* Default Page when /customer is visited */}
                <Route path="about" element={<About />} />
                <Route path="features" element={<Features />} />
                <Route path="services" element={<Services />} />
                <Route path="pricing" element={<Pricing />} />
                <Route path="contact" element={<Contact />} />
              </Route>
              {/* Default Route Handling */}
              {/* <Route path="/" element={<RedirectBasedOnRole />} /> */}

              {/*              <Route path="/*" element={<ProtectedRoute element={<App />} />} /> */}
            </Routes>
          </BrowserRouter>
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

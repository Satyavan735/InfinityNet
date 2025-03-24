import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/form/Login.jsx";
import Register from "./pages/form/Register.jsx";
// import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap CSS
// import "bootstrap/dist/js/bootstrap.bundle.min.js"; // Import Bootstrap JS (for components like modals)
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthProvider } from "./api/AuthProvider.jsx";
import { useAuth } from "./api/useAuth";
import CustomerDashboard from "./pages/dashboard/CustomerDashboard.jsx";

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
      <AuthProvider>
        <BrowserRouter>
          <ToastContainer />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            {/*Role-Based Redirection */}
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute element={<App />} allowedRoles={["ADMIN"]} />
              }
            />
            <Route
              path="/customer/*"
              element={
                <ProtectedRoute
                  element={<CustomerDashboard />}
                  allowedRoles={["USER"]}
                />
              }
            />
            {/* Default Route Handling */}
            <Route path="/" element={<RedirectBasedOnRole />} />

            {/*              <Route path="/*" element={<ProtectedRoute element={<App />} />} /> */}
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </StrictMode>
  );
};
export default Root;

const RedirectBasedOnRole = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return user.role === "ADMIN" ? (
    <Navigate to="/admin" replace />
  ) : (
    <Navigate to="/customer" replace />
  );
};

// Prevent multiple createRoot() calls
const container = document.getElementById("root");

// Check if root already exists
if (!container.__root) {
  container.__root = createRoot(container);
}

// Use existing root to render
container.__root.render(<Root />);

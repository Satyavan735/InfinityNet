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

const ProtectedRoute = ({ element }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <div>Loading...</div>; // Show loading while checking auth state
  return isAuthenticated ? element : <Navigate to="/login" replace />;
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
            <Route path="/*" element={<ProtectedRoute element={<App />} />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </StrictMode>
  );
};
export default Root;

// Prevent multiple createRoot() calls
const container = document.getElementById("root");

// Check if root already exists
if (!container.__root) {
  container.__root = createRoot(container);
}

// Use existing root to render
container.__root.render(<Root />);

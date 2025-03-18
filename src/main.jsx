import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/form/Login.jsx";
import Register from "./pages/form/Register.jsx";
// import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap CSS
// import "bootstrap/dist/js/bootstrap.bundle.min.js"; // Import Bootstrap JS (for components like modals)

const Root = () => {
  localStorage.setItem("isAuthenticated", "true");
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  return (
    <StrictMode>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {!isAuthenticated ? (
            <Route path="*" element={<Navigate to={"/login"} />} />
          ) : (
            <Route path="/*" element={<App />} />
          )}
        </Routes>
      </BrowserRouter>
    </StrictMode>
  );
};
export default Root;
// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <BrowserRouter>
//       <App />
//     </BrowserRouter>
//   </StrictMode>
// );
createRoot(document.getElementById("root")).render(<Root />);

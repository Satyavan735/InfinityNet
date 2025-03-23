/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { AuthContext } from "./useAuth";
import axios from "axios";
import { getAuthHeaders } from "./api";
const API_BASE_URL = "http://localhost:8080"; // Backend URL

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Function to check token validity
  const verifyToken = async (token) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/auth/validate-token`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setIsAuthenticated(response.data.valid);
    } catch (error) {
      setIsAuthenticated(false);
      localStorage.removeItem("token"); // Remove invalid token
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      verifyToken(token);
    } else {
      setLoading(false);
    }
  }, []);

  //login API
  const login = async (userData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, userData);
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        setIsAuthenticated(true); // ✅ Set authenticated to true after login
      }
      return response;
    } catch (error) {
      console.log(error.response?.data?.message);
      throw new Error(
        error.response?.data?.message || "An error occurred during login."
      );
    }
  };

  // Function to handle logout
  const logout = async () => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/auth/logout`,
        {},
        { headers: getAuthHeaders() }
      );
      if (response.data.message === "Logged out successfully") {
        console.log("Logout success");
      }
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      localStorage.removeItem("token");
      setIsAuthenticated(false);
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

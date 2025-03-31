/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { AuthContext } from "./useAuth";
import axios from "axios";
import { getAuthHeaders } from "./api";
const API_BASE_URL = "http://localhost:8080"; // Backend URL

export const AuthProvider = ({ children }) => {
  // const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Function to check token validity
  const verifyToken = async (token) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/auth/validate-token`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // setIsAuthenticated(response.data.valid);
      if (response.data.valid) {
        const role = localStorage.getItem("role");
        const user_data = JSON.parse(localStorage.getItem("user_data"));

        setUser({ token, role, user_data });
      } else {
        localStorage.removeItem("token");
        localStorage.removeItem("role");

        setUser(null);
      }
    } catch (error) {
      // setIsAuthenticated(false);
      localStorage.removeItem("token"); // Remove invalid token
      localStorage.removeItem("role");

      setUser(null);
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

      if (response.data.token && response.data.role) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", response.data.role);
        localStorage.setItem(
          "user_data",
          JSON.stringify(response.data.user_data)
        );
        setUser({
          token: response.data.token,
          role: response.data.role,
          user_data: response.data.user_data
        });
        return response.data.role; //Return role for redirection
        // setIsAuthenticated(true); // ✅ Set authenticated to true after login
      }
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
        { headers: getAuthHeaders("application/json") }
      );
      if (response.data.message === "Logged out successfully") {
        console.log("Logout success");
      }
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("role");

      setUser(null);
      // setIsAuthenticated(false);
    }
  };

  return (
    //isAuthenticated
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

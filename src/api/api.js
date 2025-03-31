/* eslint-disable no-unused-vars */

import axios from "axios";

const API_BASE_URL = "http://localhost:8080"; 
//Function to set token in headers
export const getAuthHeaders=(content_type)=>{
  const token=localStorage.getItem("token");
  return token ?{Authorization:`Bearer ${token}`,"Content-Type": `${content_type}`}:{"Content-Type": "application/json"};
};

//register API
export const registerUser = async (userData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/register`, userData);
  return response;
  } catch (error) {
    
    
    throw new Error(error.response?.data?.message||"An error occurred during registration.");
  }
  
};

//register/update Customer_profile_Details
export const updateCustomerDetails=async(formData,user_id)=>{
  
  try {
    const response = await axios.post(`${API_BASE_URL}/api/customer/${user_id}/upload`, formData, {
      headers:getAuthHeaders("multipart/form-data"),
    });
    return response.data;
    
  } catch (error) {
    console.error("Profile Update Error:", error.response?.data || error.message);
    throw new Error(error.response?.data?.message||"An error occurred during profile update.");
  }
}


//Fetach Profiles
export const fetchCustomerProfile = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/customer/${id}/profile`,{headers:getAuthHeaders("application/json")});
  
    return response.data;
  } catch (error) {
    console.error("Error fetching profile", error);
    return "Failed to fetch profile";
  }
};
//Fetach All Customer
const fetchAllCustomers = async () => {
  try {
    const response = await axios.get("/api/customer/all-profiles");
    console.log("All Customers:", response.data);
  } catch (error) {
    console.error("Error fetching all profiles", error);
  }
};





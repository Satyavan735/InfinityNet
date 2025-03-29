/* eslint-disable no-unused-vars */

import axios from "axios";

const API_BASE_URL = "http://localhost:8080"; 
//Function to set token in headers
export const getAuthHeaders=()=>{
  const token=localStorage.getItem("token");
  return token ?{Authorization:`Bearer ${token}`,"Content-Type": "application/json"}:{"Content-Type": "application/json"};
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
  console.log(formData);
  console.log(user_id);
  // try {
  //   const response = await axios.post(`${API_BASE_URL}/api/customer/${user_id}/upload`, formData, {
  //     headers: { "Content-Type": "multipart/form-data" },
  //   });
  //   return response.data;
    
  // } catch (error) {
  //   throw new Error(error.response?.data?.message||"An error occurred during profile update.");
  // }
}


//Fetach Profiles
const fetchCustomerProfile = async (id) => {
  try {
    const response = await axios.get(`/api/customer/${id}/profile`);
    console.log("Customer Profile:", response.data);
  } catch (error) {
    console.error("Error fetching profile", error);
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





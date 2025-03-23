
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




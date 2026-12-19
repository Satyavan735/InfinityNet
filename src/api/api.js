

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
export const fetchAllCustomers = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/customer/all-profiles`,{headers:getAuthHeaders("application/json")});
    console.log("All Customers:", response.data);
  } catch (error) {
    console.error("Error fetching all profiles", error);
  }
};


//Package API
export const packageService={
  //Get All Packages
  getAllPackages:async()=>{
    return await axios.get(`${API_BASE_URL}/api/packages`,{headers:getAuthHeaders("application/json")});
  },
  //Create new package
  createPackage:async(packageData)=>{
    return await axios.post(`${API_BASE_URL}/api/packages`,packageData,{headers:getAuthHeaders("application/json")});
  },
  //Update package
  updatePackage: async(id,packageData)=>{
    return await axios.put(`${API_BASE_URL}/api/packages/${id}`,packageData,{headers:getAuthHeaders("application/json")});
  },
  //Delete package
  deletePackage:async(id)=>{
    return await axios.delete(`${API_BASE_URL}/api/packages/${id}`,{headers:getAuthHeaders("application/json")});
  },
  //Search packages
  searchPackages:async(title)=>{
    return await axios.get(`${API_BASE_URL}/api/packages/search?title=${title}`,{headers:getAuthHeaders("application/json")});
  }

};

//Payment Service
export const paymentService={
    //create-order
    createOrder:async(orderData)=>{
      console.log(orderData);
      return await axios.post(`${API_BASE_URL}/api/create-order`,orderData,{headers:getAuthHeaders("application/json")});
    },
    //verify-payment
    verifyPayment:async({
                razorpay_payment_id,
                razorpay_order_id,
                razorpay_signature,
                formData,
                planDetails,
                user_id
              })=>{
     
      return await axios.post(`${API_BASE_URL}/api/verify-payment`,{
                razorpay_payment_id,
                razorpay_order_id,
                razorpay_signature,
                formData,
                planDetails,
                user_id
              },{headers:getAuthHeaders("application/json")});
    },

    //Upgrade Plan
    //create-order
    createUpgradeOrder:async(orderUpdateData,existingConnectionID)=>{
    
      return await axios.post(`${API_BASE_URL}/api/create-upgrade-order/${existingConnectionID}`,orderUpdateData,{headers:getAuthHeaders("application/json")});
    },
    //verify-payment
    verifyUpgradePayment:async(paymentData)=>{
     
      return await axios.post(`${API_BASE_URL}/api/verify-upgrade-payment`,{
       
      planDetails:paymentData.planDetails,
      razorpay_payment_id: paymentData.razorpay_payment_id,
      razorpay_order_id: paymentData.razorpay_order_id,
      razorpay_signature: paymentData.razorpay_signature,
      existing_connection_id: paymentData.existing_connection_id,
      user_id: paymentData.user_id
      },{headers:getAuthHeaders("application/json")});
    }
};

//Billing API
export const billingService={
  //Get All Invoices
  getAllBillingDetails:async()=>{
    return await axios.get(`${API_BASE_URL}/api/billing-details`,{headers:getAuthHeaders("application/json")});
  },

   //Get All Invoices By userID
   getAllBillingDetailsByUserID:async(user_id)=>{
    return await axios.get(`${API_BASE_URL}/api/billing-details/user/${user_id}`,{headers:getAuthHeaders("application/json")});
  },
  
  //Delete Invoice
  deleteInvoice:async(invoice_id)=>{
    return await axios.delete(`${API_BASE_URL}/api/billing-details/${invoice_id}`,{headers:getAuthHeaders("application/json")});
  },
 

};

//Invoice API
export const incomeService={
  //Get All Incomes
  getAllIncome:async()=>{
    return await axios.get(`${API_BASE_URL}/api/income`,{headers:getAuthHeaders("application/json")});
  },
  //Create new Income
  createIncome:async(incomeData)=>{
    return await axios.post(`${API_BASE_URL}/api/income`,incomeData,{headers:getAuthHeaders("application/json")});
  },
  //Update Income
  updateIncome: async(id,incomeData)=>{
    return await axios.put(`${API_BASE_URL}/api/income/${id}`,incomeData,{headers:getAuthHeaders("application/json")});
  },
  //Delete Income
  deleteIncome:async(id)=>{
    return await axios.delete(`${API_BASE_URL}/api/income/${id}`,{headers:getAuthHeaders("application/json")});
  },
  

};

//Expense API
export const expenseService={
  //Get All Expense
  getAllExpense:async()=>{
    return await axios.get(`${API_BASE_URL}/api/expense`,{headers:getAuthHeaders("application/json")});
  },
  //Create new Expense
  createExpense:async(expenseData)=>{
    return await axios.post(`${API_BASE_URL}/api/expense`,expenseData,{headers:getAuthHeaders("application/json")});
  },
  //Update Expense
  updateExpense: async(id,expenseData)=>{
    return await axios.put(`${API_BASE_URL}/api/expense/${id}`,expenseData,{headers:getAuthHeaders("application/json")});
  },
  //Delete Expense
  deleteExpense:async(id)=>{
    return await axios.delete(`${API_BASE_URL}/api/expense/${id}`,{headers:getAuthHeaders("application/json")});
  },
  

};

//Network Connection API
export const networkConnectionService={
  //Get All Connection
  getAllConnection:async()=>{
    return await axios.get(`${API_BASE_URL}/api/network-connections`,{headers:getAuthHeaders("application/json")});
  },
  
  //Update Status
  updateConnectionStatus: async(connection_id,status)=>{
    return await axios.put(`${API_BASE_URL}/api/network-connections/${connection_id}`,{status},{headers:getAuthHeaders("application/json")});
  },
  //Delete Connection
  deleteConnection:async(connection_id)=>{
    return await axios.delete(`${API_BASE_URL}/api/network-connections/${connection_id}`,{headers:getAuthHeaders("application/json")});
  },
  

};

//Active Plan Api
export const activePlanService={
  //Get Active Plan 
  getActivePlanByUserID:async(user_id)=>{
    return await axios.get(`${API_BASE_URL}/api/network-connections/user/${user_id}`,{headers:getAuthHeaders("application/json")});
  },
 
  //Get Active Plan By ConnectionID
  getActivePlanByConnectionID:async(connection_id)=>{
    return await axios.get(`${API_BASE_URL}/api/network-connections/${connection_id}`,{headers:getAuthHeaders("application/json")});
  },
 

};




//Payment Service
export const rechargeService={
  getAllRechargeHistory:async()=>{
    return await axios.get(`${API_BASE_URL}/api/recharge`,{headers:getAuthHeaders("application/json")});
  },
  getAllRechargeHistoryByUserID:async(user_id)=>{
    return await axios.get(`${API_BASE_URL}/api/recharge/user/${user_id}`,{headers:getAuthHeaders("application/json")});
  },
    
    //verify-payment
    verifyRechargePayment:async(paymentData)=>{
     
      return await axios.post(`${API_BASE_URL}/api/recharge/verify-payment`,{
     
      razorpay_payment_id: paymentData.razorpay_payment_id,
      razorpay_order_id: paymentData.razorpay_order_id,
      razorpay_signature: paymentData.razorpay_signature,
      existing_connection_id: paymentData.existing_connection_id,
      user_id: paymentData.user_id
      },{headers:getAuthHeaders("application/json")});
    }
};

//Issue API
export const issueService={
  //Get All Issue
  getAllIssue:async()=>{
    return await axios.get(`${API_BASE_URL}/api/connectivity_issue`,{headers:getAuthHeaders("application/json")});
  },
  getAllIssueByUserID:async(user_id)=>{
    return await axios.get(`${API_BASE_URL}/api/connectivity_issue/user/${user_id}`,{headers:getAuthHeaders("application/json")});
  },
  //Create new Issue
  createIssue:async(issueData)=>{
    return await axios.post(`${API_BASE_URL}/api/connectivity_issue`,issueData,{headers:getAuthHeaders("application/json")});
  },
  //Update Expense
  updateIssue: async(id,issueData)=>{
    return await axios.put(`${API_BASE_URL}/api/connectivity_issue/${id}`,issueData,{headers:getAuthHeaders("application/json")});
  },
  
  //Delete Issue
  deleteIssue:async(id)=>{
    return await axios.delete(`${API_BASE_URL}/api/connectivity_issue/${id}`,{headers:getAuthHeaders("application/json")});
  },
  

};


//Server API
export const serverService = {
  //Get All Servers
  getAllServers: async () => {
    return await axios.get(`${API_BASE_URL}/api/server-details`, {
      headers: getAuthHeaders("application/json"),
    });
  },
  //Create new Server
  addNewServer: async (serverData) => {
    return await axios.post(`${API_BASE_URL}/api/server-details`, serverData, {
      headers: getAuthHeaders("application/json"),
    });
  },
  //Update Server
  updateServer: async (id, serverData) => {
    return await axios.put(
      `${API_BASE_URL}/api/server-details/${id}`,
      serverData,
      {
        headers: getAuthHeaders("application/json"),
      }
    );
  },
  //Delete Server
  deleteServer: async (id) => {
    return await axios.delete(`${API_BASE_URL}/api/server-details/${id}`, {
      headers: getAuthHeaders("application/json"),
    });
  },
};

//Staff API
export const staffService = {
  //Get All Staffs
  getAllStaff: async () => {
    return await axios.get(`${API_BASE_URL}/api/staff-details`, {
      headers: getAuthHeaders("application/json"),
    });
  },
  //Create new Staff
  addStaff: async (staffData) => {
    return await axios.post(`${API_BASE_URL}/api/staff-details`, staffData, {
      headers: getAuthHeaders("application/json"),
    });
  },
  //Update Staff
  updateStaff: async (id, staffData) => {
    return await axios.put(
      `${API_BASE_URL}/api/staff-details/${id}`,
      staffData,
      {
        headers: getAuthHeaders("application/json"),
      }
    );
  },
  //Delete Staff
  deleteStaff: async (id) => {
    return await axios.delete(`${API_BASE_URL}/api/staff-details/${id}`, {
      headers: getAuthHeaders("application/json"),
    });
  },
};


//Company API
export const companyService = {
  //Get All Company
  getAllCompanies: async () => {
    return await axios.get(`${API_BASE_URL}/api/company-details`, {
      headers: getAuthHeaders("application/json"),
    });
  },
  //Create new Company
  addNewCompany: async (companyData) => {
    return await axios.post(
      `${API_BASE_URL}/api/company-details`,
      companyData,
      {
        headers: getAuthHeaders("application/json"),
      }
    );
  },
  //Update Company
  updateCompany: async (id, companyData) => {
    return await axios.put(
      `${API_BASE_URL}/api/company-details/${id}`,
      companyData,
      {
        headers: getAuthHeaders("application/json"),
      }
    );
  },
  //Delete Company
  deleteCompany: async (id) => {
    return await axios.delete(`${API_BASE_URL}/api/company-details/${id}`, {
      headers: getAuthHeaders("application/json"),
    });
  },
};

//Admin API
export const adminService = {
  //Get All Admin
  getAllAdmins: async () => {
    return await axios.get(`${API_BASE_URL}/auth/admin-details`, {
      headers: getAuthHeaders("application/json"),
    });
  },
  //Create new Admin
  addNewAdmin: async (adminData) => {
    return await axios.post(`${API_BASE_URL}/auth/register-admin`, adminData, {
      headers: getAuthHeaders("application/json"),
    });
  },
  //Update Admin
  updateAdmin: async (id, adminData) => {
    return await axios.put(
      `${API_BASE_URL}/auth/admin-details/${id}`,
      adminData,
      {
        headers: getAuthHeaders("application/json"),
      }
    );
  },
  //Delete Admin
  deleteAdmin: async (id) => {
    return await axios.delete(`${API_BASE_URL}/auth/admin-details/${id}`, {
      headers: getAuthHeaders("application/json"),
    });
  },
};


//Invoice API
export const staffInvoiceService={
  //Get All Invoice
  getAllStaffInvoice:async()=>{
    return await axios.get(`${API_BASE_URL}/api/staff-invoice`,{headers:getAuthHeaders("application/json")});
  },
  //Create new Invoice
  createStaffInvoice:async(invoiceData)=>{
    return await axios.post(`${API_BASE_URL}/api/staff-invoice`,invoiceData,{headers:getAuthHeaders("application/json")});
  },
  //Update Invoice
  updateStaffInvoice: async(id,invoiceData)=>{
    return await axios.put(`${API_BASE_URL}/api/staff-invoice/${id}`,invoiceData,{headers:getAuthHeaders("application/json")});
  },
  //Delete Invoice
  deleteStaffInvoice:async(id)=>{
    return await axios.delete(`${API_BASE_URL}/api/staff-invoice/${id}`,{headers:getAuthHeaders("application/json")});
  },
  

};
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CssBaseline from "@mui/material/CssBaseline";
import Stack from "@mui/material/Stack";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Stepper from "@mui/material/Stepper";
import Typography from "@mui/material/Typography";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import PersonalDetails from "./PersonalDetails";
import AddressDetails from "./AddressDetails";

import { Chip, Divider } from "@mui/material";
import ReviewPay from "./ReviewPay";
import { Form, Formik } from "formik";

import { validationSchema } from "../../assets/js/validationSchema";
import { fetchCustomerProfile, paymentService } from "../../api/api";
import { prefix } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../../api/useAuth";
import { useNavigate } from "react-router-dom";
// import Razorpay from "razorpay";

// Define steps array at the top level of the component file
const steps = ["Personal details", "Address information", "Review and pay"];

const SubscriptionForm = ({ selectedPlan, onGoBack }) => {
  const { user } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const currentValidationSchema = validationSchema[activeStep];
  const [isSubmitted, setIsSubmitted] = useState(false); // New state for submission status
  const [invoiceId, setInvoiceId] = useState("");
  const [connectionId, setConnectionId] = useState("");
  const [customerProfile, setCustomerProfile] = useState("");
  const navigate = useNavigate();
  const handleNext = () => {
    setActiveStep(activeStep + 1);
  };

  const handleBack = () => {
    setActiveStep(activeStep - 1);
  };

  const getInitialValues = (customerProfile) => ({
    personalDetails: {
      name: customerProfile?.name || "",
      email: customerProfile?.email || "",
      phone: customerProfile?.phone || "",
      alternate_number: customerProfile?.alternateNumber || ""
    },
    addressDetails: {
      address: customerProfile
        ? `${customerProfile.extra || ""}${
            customerProfile.extra && customerProfile.area ? ", " : ""
          }${customerProfile.area || ""}`
        : "",
      house_no: customerProfile?.houseNo || "",
      tal: customerProfile?.tal || "",
      district: customerProfile?.district || "",
      floor: customerProfile?.floor || "",
      city: customerProfile?.city || "",
      state: customerProfile?.state || "",
      zip: customerProfile?.zip || "",
      country: customerProfile?.country || ""
    }
  });

  // Then in your component:
  const [initialValues, setInitialValues] = useState(getInitialValues({}));
  useEffect(() => {
    const fetchProfile = async () => {
      const data = await fetchCustomerProfile(user.user_data.id);
      setCustomerProfile(data);
      setInitialValues(getInitialValues(data));
    };
    fetchProfile();
  }, [user.user_data.id]);
  console.log(customerProfile);
  // Add this useEffect to load Razorpay script
  useEffect(() => {
    const loadRazorpayScript = () => {
      return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => {
          console.log("Razorpay script loaded");
          resolve(true);
        };
        script.onerror = () => {
          console.error("Razorpay script failed to load");
          resolve(false);
        };
        document.body.appendChild(script);
      });
    };

    loadRazorpayScript();
  }, []);
  const handleSubmit = async (values, actions) => {
    if (activeStep === steps.length - 1) {
      try {
        // First verify the Razorpay object is available
        if (!window.Razorpay) {
          throw new Error("Razorpay payment gateway is not available");
        }

        const Data = {
          amount: selectedPlan.price.replace(/\D/g, ""),
          currency: "INR",
          receipt: `order_${Date.now()}`,
          notes: {
            plan: selectedPlan.title,
            customerName: values.personalDetails.name,
            customerEmail: values.personalDetails.email
          }
        };

        // Create order on backend
        const orderResponse = await paymentService.createOrder(Data);
        const orderData = orderResponse.data;

        // Verify the key is available
        if (!import.meta.env.VITE_RAZORPAY_KEY) {
          throw new Error("Razorpay key is not configured");
        }

        // Razorpay options
        const options = {
          key: import.meta.env.VITE_RAZORPAY_KEY,
          amount: orderData.amount,
          currency: orderData.currency,
          name: "InfinityNet",
          description: selectedPlan.title,
          image: "/images/InfinityNetLogo.png",
          image_width: 120,
          image_height: 40,
          order_id: orderData.id,
          handler: async function (response) {
            console.log(response.razorpay_signature);
            try {
              const verificationResponse = await paymentService.verifyPayment({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                formData: values,
                planDetails: selectedPlan
              });

              const verificationData = verificationResponse.data;
              if (verificationData.success) {
                setInvoiceId(verificationData.invoiceId);
                setConnectionId(verificationData.connectionId);
                setIsSubmitted(true);
                setActiveStep(activeStep + 1);
              } else {
                alert(
                  "Payment verification failed: " + verificationData.message
                );
              }
            } catch (error) {
              console.error("Verification error:", error);
              alert("Error verifying payment");
            }
          },
          prefill: {
            name: values.personalDetails.name,
            email: values.personalDetails.email,
            contact: values.personalDetails.phone
          },
          theme: {
            color: "#3399cc"
          },
          config: {
            display: {
              preferences: {
                hide_default_notes: true // Reduces cookie usage warnings
              }
            }
          }
        };
        options.modal = {
          ondismiss: function () {
            console.log("Razorpay modal closed.");
            // Optional: delay unmounting or redirection
          }
        };

        // Initialize Razorpay with options
        const rzp = new window.Razorpay(options);

        // Set up event handlers
        rzp.on("payment.failed", function (response) {
          alert(`Payment failed: ${response.error.description}`);
        });

        // Open the payment modal
        rzp.open();
      } catch (error) {
        console.error("Payment error:", error);
        alert(`Payment failed: ${error.message}`);
        actions.setSubmitting(false);
      }
    } else {
      setActiveStep(activeStep + 1);
      actions.setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      enableReinitialize={true} // This allows Formik to reset when initialValues change
      validationSchema={validationSchema[activeStep]}
      onSubmit={handleSubmit}
    >
      {({ values, errors, touched, isValid, isSubmitting, validateForm }) => (
        <Form>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              maxWidth: "1200px",
              mx: "auto",
              height: "auto",
              minHeight: "100vh",
              overflow: "hidden"
            }}
          >
            <CssBaseline />

            {/* Back Button */}
            <Box sx={{ position: "relative", top: "2rem", left: "1rem" }}>
              <Button
                onClick={onGoBack}
                variant="text"
                startIcon={<ChevronLeftRoundedIcon />}
                sx={{ textTransform: "capitalize" }}
              >
                Back to plans
              </Button>
            </Box>

            {/* Main Content */}
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                flexGrow: 1,
                overflow: "hidden",
                marginBottom: "3%"
              }}
            >
              {/* Left Sidebar  */}
              <Box
                sx={{
                  display: { xs: "none", md: "flex" },
                  flexDirection: "column",
                  width: { md: "30%", lg: "25%" },
                  backgroundColor: "background.paper",
                  borderRight: "1px solid",
                  borderColor: "divider",
                  alignItems: "start",
                  pt: 16,
                  px: 4,
                  gap: 2,
                  overflow: "auto"
                }}
              >
                {/* Plan Title and Price */}
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 600, color: "primary.main" }}
                >
                  {selectedPlan?.title}
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {selectedPlan?.price}
                </Typography>
                {/* Plan Features Grid - 2 columns */}
                <Box
                  sx={{
                    width: "100%",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", // Responsive columns
                    gap: 1.5,
                    overflow: "hidden",
                    pt: 1,
                    pb: 2 // Padding to prevent clipping
                  }}
                >
                  {selectedPlan?.description?.slice(0, 6).map((item, index) => {
                    const [icon, ...textParts] = item.split(" ");
                    const text = textParts.join(" ");

                    return (
                      <Box
                        key={index}
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          p: 1,
                          borderRadius: 1,
                          bgcolor: "background.default",

                          height: "100%",
                          boxSizing: "border-box" // Prevents overflow
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "1.25rem",
                            lineHeight: 1,
                            minWidth: "24px" // Fixed icon width
                          }}
                        >
                          {icon}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            flex: 1,
                            wordBreak: "break-word" // Ensures text wraps properly
                          }}
                        >
                          {text}
                        </Typography>
                      </Box>
                    );
                  })}
                </Box>
              </Box>

              {/* Main Content Area */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  flexGrow: 1,
                  width: { xs: "100%", md: "70%", lg: "75%" },
                  pt: { xs: 1, sm: 2 },
                  px: { xs: 2, sm: 4 },
                  overflow: "auto"
                }}
              >
                <Box
                  sx={{
                    mb: 5,
                    textAlign: { sm: "left", md: "center" }
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 700, color: "primary.main" }}
                  >
                    Internet Plan Subscription
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    sx={{ color: "text.secondary", mt: 1 }}
                  >
                    Get connected with blazing-fast speeds and reliable service
                  </Typography>
                </Box>

                {/* Stepper */}
                <Stepper
                  activeStep={activeStep}
                  sx={{
                    width: "100%",
                    maxWidth: "800px",
                    mx: "auto",
                    mb: 4,
                    display: { xs: "none", md: "flex" }
                  }}
                >
                  {steps.map((label) => (
                    <Step key={label} sx={{ flex: 1, px: 0 }}>
                      <StepLabel>{label}</StepLabel>
                    </Step>
                  ))}
                </Stepper>

                {/* Mobile Stepper */}
                <Stepper
                  activeStep={activeStep}
                  alternativeLabel
                  sx={{
                    display: { xs: "flex", md: "none" },
                    mb: 4,
                    "& .MuiStepLabel-label": {
                      fontSize: "0.75rem"
                    }
                  }}
                >
                  {steps.map((label) => (
                    <Step key={label}>
                      <StepLabel>{label}</StepLabel>
                    </Step>
                  ))}
                </Stepper>
                {isSubmitted ? (
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      p: 4,
                      my: 4,
                      borderRadius: 2,
                      backgroundColor: "background.paper",
                      boxShadow: 1,
                      maxWidth: 600,
                      mx: "auto"
                    }}
                  >
                    <CheckCircleRoundedIcon
                      sx={{
                        fontSize: 80,
                        color: "success.main",
                        mb: 2
                      }}
                    />

                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                      Welcome to InfinityNet!
                    </Typography>

                    <Typography
                      variant="body1"
                      sx={{ color: "text.secondary", mb: 3 }}
                    >
                      Your <strong>{selectedPlan.title}</strong> internet plan
                      has been successfully activated. Our team will contact you
                      shortly to schedule your installation.
                    </Typography>

                    <Box
                      sx={{
                        display: "flex",
                        gap: 2,
                        flexDirection: { xs: "column", sm: "row" },
                        width: "100%",
                        justifyContent: "center"
                      }}
                    >
                      <Button
                        variant="contained"
                        startIcon={<ChevronLeftRoundedIcon />}
                        onClick={onGoBack}
                        sx={{
                          px: 4,
                          textTransform: "capitalize"
                        }}
                      >
                        View Other Plans
                      </Button>

                      <Button
                        type="button"
                        variant="outlined"
                        endIcon={<ChevronRightRoundedIcon />}
                        onClick={() =>
                          navigate("/customer/active-plan", {
                            state: { connectionId }
                          })
                        }
                        sx={{
                          px: 4,
                          textTransform: "capitalize"
                        }}
                      >
                        Installation Details
                      </Button>
                    </Box>

                    <Typography
                      variant="caption"
                      sx={{
                        display: "block",
                        mt: 3,
                        color: "text.secondary"
                      }}
                    >
                      Connection ID: {connectionId} • Expected activation within
                      24-48 hours
                    </Typography>
                  </Box>
                ) : (
                  // Form Content
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      flexGrow: 1,
                      width: "100%",
                      maxWidth: "800px",
                      mx: "auto",
                      pb: 4
                    }}
                  >
                    {/* {getStepContent(activeStep)} */}
                    {activeStep === 0 && <PersonalDetails />}
                    {activeStep === 1 && <AddressDetails />}
                    {activeStep === 2 && (
                      <ReviewPay
                        selectedPlan={selectedPlan}
                        personalDetails={values.personalDetails}
                        addressDetails={values.addressDetails}
                      />
                    )}

                    {/* Navigation Buttons */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",

                        mt: 4,
                        gap: 2
                      }}
                    >
                      {activeStep !== 0 && (
                        <Button
                          startIcon={<ChevronLeftRoundedIcon />}
                          onClick={handleBack}
                          variant="text"
                          sx={{ textTransform: "capitalize" }}
                        >
                          Previous
                        </Button>
                      )}

                      <Button
                        variant="contained"
                        type={
                          activeStep === steps.length - 1 ? "submit" : "button"
                        }
                        endIcon={<ChevronRightRoundedIcon />}
                        onClick={async (e) => {
                          if (activeStep !== steps.length - 1) {
                            e.preventDefault();
                            const stepErrors = await validateForm();

                            // Only proceed if no errors
                            if (Object.keys(stepErrors).length === 0) {
                              handleNext();
                            }
                          }
                        }}
                        sx={{ ml: "auto", textTransform: "capitalize" }}
                        // disabled={isSubmitting}
                      >
                        {activeStep === steps.length - 1 ? "Pay Now" : "Next"}
                      </Button>
                    </Box>
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        </Form>
      )}
    </Formik>
  );
};

export default SubscriptionForm;

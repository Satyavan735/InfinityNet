/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CssBaseline from "@mui/material/CssBaseline";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import { Chip, Divider } from "@mui/material";
import { Form, Formik } from "formik";
import { useAuth } from "../../api/useAuth";
import { useNavigate } from "react-router-dom";
import RazorpayPayment from "../../components/RazorpayPayment";
import { fetchCustomerProfile, paymentService } from "../../api/api";

const UpgradeSubscription = ({ activePlan, selectedPlan, onGoBack }) => {
  const { user } = useAuth();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [invoiceId, setInvoiceId] = useState("");
  const [connectionId, setConnectionId] = useState(
    activePlan.connectionId || ""
  );

  const [customerProfile, setCustomerProfile] = useState("");
  const navigate = useNavigate();
  const { initiatePayment } = RazorpayPayment();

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
      house_no: activePlan?.houseNo || "",
      tal: activePlan?.tal || "",
      district: activePlan?.district || "",
      floor: activePlan?.floor || "",
      city: activePlan?.city || "",
      state: activePlan?.state || "",
      zip: activePlan?.zip || "",
      country: activePlan?.country || ""
    }
  });

  const [initialValues, setInitialValues] = useState(getInitialValues({}));

  useEffect(() => {
    const fetchProfile = async () => {
      const data = await fetchCustomerProfile(user.user_data.id);
      setCustomerProfile(data);
      setInitialValues(getInitialValues(data));
    };
    fetchProfile();
  }, [user.user_data.id]);

  const handleSubmit = async (values, actions) => {
    try {
      // Extract security deposit from plan description
      const securityDepositMatch = selectedPlan.description
        .find((item) => item.includes("Security Deposit"))
        ?.match(/₹([\d,]+)/);

      const securityDeposit = securityDepositMatch
        ? parseInt(securityDepositMatch[1].replace(/,/g, ""))
        : 0;

      // Calculate total amount (plan price + security deposit)
      const planPrice = parseInt(selectedPlan.price.replace(/\D/g, ""));
      const totalAmount = planPrice + securityDeposit;
      // Add security deposit to selected plan
      const updatedPlan = {
        ...selectedPlan,
        securityDeposit: securityDeposit
      };
      await initiatePayment({
        amount: totalAmount.toString(),
        planTitle: selectedPlan.title,
        customerName: values.personalDetails.name,
        customerEmail: values.personalDetails.email,
        customerPhone: values.personalDetails.phone,
        createOrder: (data) =>
          paymentService.createUpgradeOrder(data, connectionId),
        verifyPayment: (data) =>
          paymentService.verifyUpgradePayment({
            ...data,
            existing_connection_id: connectionId,
            planDetails: updatedPlan,
            user_id: user.user_data.id
          }),
        onSuccess: (data) => {
          setInvoiceId(data.invoiceId);
          setConnectionId(data.connectionId);
          setIsSubmitted(true);
        },
        onFailure: (message) => {
          alert(message);
          actions.setSubmitting(false);
        }
      });
    } catch (error) {
      alert(error.message);
      actions.setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      enableReinitialize={true}
      onSubmit={handleSubmit}
    >
      {({ values, isSubmitting }) => (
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
              {/* Left Sidebar - Plan Details */}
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
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 600, color: "primary.main" }}
                >
                  {selectedPlan?.title}
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {selectedPlan?.price}
                </Typography>
                <Box
                  sx={{
                    width: "100%",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: 1.5,
                    overflow: "hidden",
                    pt: 1,
                    pb: 2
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
                          boxSizing: "border-box"
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "1.25rem",
                            lineHeight: 1,
                            minWidth: "24px"
                          }}
                        >
                          {icon}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            flex: 1,
                            wordBreak: "break-word"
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
                    Upgrade Subscription Plan
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    sx={{ color: "text.secondary", mt: 1 }}
                  >
                    Review your details and proceed to payment
                  </Typography>
                </Box>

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
                  <Box sx={{ width: "100%", maxWidth: 800, mx: "auto" }}>
                    <Typography
                      variant="h5"
                      gutterBottom
                      sx={{
                        fontWeight: 600,
                        mb: 3,
                        color: "primary.main"
                      }}
                    >
                      Internet Service Summary
                    </Typography>

                    {/* Plan Details */}
                    <Box
                      sx={{
                        mb: 4,
                        p: 3,
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 2,
                        backgroundColor: "background.paper",
                        boxShadow: "0px 2px 8px rgba(0,0,0,0.05)"
                      }}
                    >
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                        {selectedPlan.title}
                      </Typography>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 700,
                          color: "primary.main",
                          mb: 2
                        }}
                      >
                        {selectedPlan.price}
                      </Typography>

                      <Divider sx={{ my: 2 }} />

                      <Typography variant="subtitle2" sx={{ mb: 2 }}>
                        INCLUDED FEATURES:
                      </Typography>
                      <Stack
                        direction="row"
                        flexWrap="wrap"
                        sx={{
                          "& > *": {
                            mr: "12px !important",
                            mb: "8px !important",
                            "&:last-child": {
                              mr: 0
                            }
                          }
                        }}
                      >
                        {selectedPlan.description.map((feature, index) => (
                          <Chip
                            key={index}
                            label={feature}
                            size="small"
                            color="primary"
                            variant="outlined"
                            sx={{
                              m: 0
                            }}
                          />
                        ))}
                      </Stack>
                    </Box>

                    {/* Personal Information */}
                    <Box
                      sx={{
                        mb: 4,
                        p: 3,
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 2,
                        backgroundColor: "background.paper",
                        boxShadow: "0px 2px 8px rgba(0,0,0,0.05)"
                      }}
                    >
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                        Personal Information
                      </Typography>

                      <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={2}
                        sx={{ mb: 2 }}
                      >
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" color="text.secondary">
                            Full Name:
                          </Typography>
                          <Typography>{values.personalDetails.name}</Typography>
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" color="text.secondary">
                            Email
                          </Typography>
                          <Typography>
                            {values.personalDetails.email}
                          </Typography>
                        </Box>
                      </Stack>

                      <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={2}
                      >
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" color="text.secondary">
                            Phone
                          </Typography>
                          <Typography>
                            {values.personalDetails.phone}
                          </Typography>
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" color="text.secondary">
                            Alternate Phone
                          </Typography>
                          <Typography>
                            {values.personalDetails.alternate_number ||
                              "Not provided"}
                          </Typography>
                        </Box>
                      </Stack>
                    </Box>

                    {/* Address Information */}
                    <Box
                      sx={{
                        mb: 4,
                        p: 3,
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 2,
                        backgroundColor: "background.paper",
                        boxShadow: "0px 2px 8px rgba(0,0,0,0.05)"
                      }}
                    >
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                        Installation Address
                      </Typography>

                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          Street Address
                        </Typography>
                        <Typography>
                          {values.addressDetails.house_no},{" "}
                          {values.addressDetails.address}
                        </Typography>
                      </Box>

                      <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={2}
                        sx={{ mb: 2 }}
                      >
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" color="text.secondary">
                            City
                          </Typography>
                          <Typography>{values.addressDetails.city}</Typography>
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" color="text.secondary">
                            State/Province
                          </Typography>
                          <Typography>{values.addressDetails.state}</Typography>
                        </Box>
                      </Stack>

                      <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={2}
                      >
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" color="text.secondary">
                            ZIP/Postal Code
                          </Typography>
                          <Typography>{values.addressDetails.zip}</Typography>
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" color="text.secondary">
                            Country
                          </Typography>
                          <Typography>
                            {values.addressDetails.country}
                          </Typography>
                        </Box>
                      </Stack>
                    </Box>

                    {/* Payment Button */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        mt: 4
                      }}
                    >
                      <Button
                        variant="contained"
                        type="submit"
                        size="large"
                        disabled={isSubmitting}
                        sx={{
                          px: 3,
                          py: 1,
                          fontSize: "1rem",
                          textTransform: "capitalize"
                        }}
                      >
                        {isSubmitting ? "Processing..." : "Proceed to Payment"}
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

export default UpgradeSubscription;

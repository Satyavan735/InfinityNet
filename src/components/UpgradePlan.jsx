/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { PageTitle, Pricing } from "./ContentSections";
import { activePlanService, packageService } from "../api/api";
import UpgradeSubscription from "../pages/form/UpgradeSubscription";
import { useAuth } from "../api/useAuth";
import { Box, CircularProgress } from "@mui/material";
import { useLocation } from "react-router-dom";

const UpgradePlan = () => {
  const [packages, setPackages] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  const { state } = useLocation();
  const [activePlan, setActivePlan] = useState(state?.activePlan || null); // Initialize with state
  const { user } = useAuth();

  console.log(activePlan); // This should be inside useEffect if needed for debugging

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
  };

  const handleGoBack = () => {
    setSelectedPlan(null);
  };

  const loadPackages = async () => {
    try {
      const response = await packageService.getAllPackages();
      setPackages(response.data);
    } catch (error) {
      console.error("Error loading packages:", error);
    }
  };

  useEffect(() => {
    // First check if we have activePlan from state
    if (state?.activePlan) {
      setActivePlan(state.activePlan);
      setLoading(false);
    }
    loadPackages();
  }, [state]); // Add state to dependency array
  return (
    <>
      <PageTitle
        title={"Upgrade Plan"}
        desc={
          " Enjoy reliable connectivity, no hidden charges, and 24/7 customer support. Upgrade today and experience the fastest internet at the best price! 🚀"
        }
      />
      {/* conditionaly render pricing or subscription form */}
      {loading ? (
        <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
          <CircularProgress />
        </Box>
      ) : !activePlan ? (
        // Show message if no active plan found
        <Box
          sx={{
            p: 4,
            textAlign: "center",
            color: "gray",
            bgcolor: "#f5f5f5", // Light grey background
            borderRadius: 2, // Rounded corners (8px)
            maxWidth: 600,
            mx: "auto", // Center horizontally
            mt: 4, // Margin top
            mb: 4
          }}
        >
          <h2>No active plan found for your account.</h2>
          <p>Please contact support or subscribe to a plan to get started.</p>
        </Box>
      ) : !selectedPlan ? (
        <Pricing
          activePlan={activePlan}
          packages={packages}
          onPlanSelect={handlePlanSelect}
        />
      ) : (
        <UpgradeSubscription
          activePlan={activePlan}
          selectedPlan={selectedPlan}
          onGoBack={handleGoBack}
        />
      )}
    </>
  );
};

export default UpgradePlan;

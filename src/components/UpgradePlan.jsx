import React, { useEffect, useState } from "react";
import { PageTitle, Pricing } from "./ContentSections";
import { activePlanService, packageService } from "../api/api";
import UpgradeSubscription from "../pages/form/UpgradeSubscription";
import { useAuth } from "../api/useAuth";
import { Box, CircularProgress } from "@mui/material";

const UpgradePlan = () => {
  const [packages, setPackages] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activePlan, setActivePlan] = useState(null);

  const { user } = useAuth();
  useEffect(() => {
    const loadActivePlan = async () => {
      try {
        setLoading(true);
        const response = await activePlanService.getActivePlanByUserID(
          user.user_data.id
        );
        setActivePlan(response.data);
      } catch (err) {
        console.error("Error loading active plan:", err);
      } finally {
        setLoading(false);
      }
    };

    loadActivePlan();
  }, [user.user_data.id]);
  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
  };
  //This function resets the selected plan(goes back to pricing)
  const handleGoBack = () => {
    setSelectedPlan(null);
  };

  useEffect(() => {
    loadPackages();
  }, []);

  const loadPackages = async () => {
    try {
      const response = await packageService.getAllPackages();
      setPackages(response.data);
    } catch (error) {
      console.error("Error loading packages:", error);
    }
  };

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
          selectedPlan={selectedPlan}
          onGoBack={handleGoBack}
        />
      )}
    </>
  );
};

export default UpgradePlan;

import React, { useEffect, useState } from "react";
import { PageTitle, Pricing } from "./ContentSections";
import { packageService } from "../api/api";
import SubscriptionForm from "../pages/form/SubscriptionForm";

const PricingPlans = () => {
  const [packages, setPackages] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);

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
        title={"Internet Plans & Pricing"}
        desc={
          "Choose from our flexible and high-speed WiFi monthly plans designed to fit your needs. Whether you need unlimited browsing, seamless streaming, or gaming at ultra-fast speeds, we have the perfect plan for you. Enjoy reliable connectivity, no hidden charges, and 24/7 customer support. Upgrade today and experience the fastest internet at the best price! 🚀"
        }
      />
      {/* conditionaly render pricing or subscription form */}
      {!selectedPlan ? (
        <Pricing
          activePlan={null}
          packages={packages}
          onPlanSelect={handlePlanSelect}
        />
      ) : (
        <SubscriptionForm selectedPlan={selectedPlan} onGoBack={handleGoBack} />
      )}
    </>
  );
};

export default PricingPlans;

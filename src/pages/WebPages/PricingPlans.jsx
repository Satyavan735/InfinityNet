import React from "react";
import { PageTitle, Pricing } from "./ContentSections";

const PricingPlans = () => {
  return (
    <>
      <PageTitle
        title={"Internet Plans & Pricing"}
        desc={
          "Choose from our flexible and high-speed WiFi monthly plans designed to fit your needs. Whether you need unlimited browsing, seamless streaming, or gaming at ultra-fast speeds, we have the perfect plan for you. Enjoy reliable connectivity, no hidden charges, and 24/7 customer support. Upgrade today and experience the fastest internet at the best price! 🚀"
        }
      />
      <Pricing />
    </>
  );
};

export default PricingPlans;

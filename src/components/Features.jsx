import React from "react";
import { FeaturesContent, PageTitle } from "./ContentSections";

const Features = () => {
  return (
    <>
      <PageTitle
        title={"Features"}
        desc={
          " Enjoy reliable connectivity, no hidden charges, and 24/7 customer support. Upgrade today and experience the fastest internet at the best price! 🚀"
        }
      />
      <FeaturesContent className="section-padding" />
    </>
  );
};

export default Features;

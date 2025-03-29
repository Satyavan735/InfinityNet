import React from "react";
import { AboutUsContent, PageTitle } from "./ContentSections";

const AboutUs = () => {
  return (
    <>
      <PageTitle
        title={"About Us"}
        desc={
          "At InfinityNet, we believe that fast, reliable, and affordable internet should be accessible to everyone"
        }
      />
      <AboutUsContent className="section-padding" />
    </>
  );
};

export default AboutUs;

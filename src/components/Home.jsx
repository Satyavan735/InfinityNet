import React from "react";
import {
  AboutUsContent,
  FeaturesContent,
  SectionTitle,
  ServicesContent
} from "./ContentSections";
import Hero from "./Hero";
const Home = () => {
  return (
    <>
      <Hero />
      <SectionTitle title={"Services"} />
      <ServicesContent />
      <SectionTitle title={"About Us"} />
      <AboutUsContent />
      <SectionTitle title={"Features"} />
      <FeaturesContent />
    </>
  );
};

export default Home;

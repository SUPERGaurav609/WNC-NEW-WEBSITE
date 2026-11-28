import React from "react";
// import Home_heading from "../Component/Home_heading";
import HeroSection from "../Component/HeroSection";
import TestimonialCarousel from "../Component/Home_TestimonialCarousel";
import Footer from "../Component/Footer";
import Services from "../Component/Services";
import TransformBussnation from "../Component/TransformBussnation";
import ProjectSection from "../Component/ProjectRe";
import FeaturedProjects from "../Component/FeaturedProjects";
import LogoSlider from "../Component/LogoSlider";
import RecognizedByBest from "../Component/RecognizedByBest";
import AgencyVision from "../Component/AgencyVision";
import HowItWorks from "../Component/HowItWorks";

function Home() {
  return (
    <>
      {/* Purana section commented out */}
      {/* <Home_heading /> */}

      {/* Artisans Style Naya Hero Section */}
      <HeroSection />
      <LogoSlider />
      
      
      <FeaturedProjects />
      <Services />
      <HowItWorks />
      {/* <RecognizedByBest />Empowering Businesses in Numbers */}
      <AgencyVision />
      <TransformBussnation />

      <TestimonialCarousel />
      
      <Footer />
    </>
  );
}

export default Home;

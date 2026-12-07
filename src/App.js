import React from "react";

import AboutSection from "./components/aboutus";
import WhyTrustUs from "./components/trust";
import ServiceSection from "./components/ourservices";
import ImpactSection from "./components/project";
import TeamSection from "./components/team";     // naan kudutha team component
import WorkingProcess from "./components/working";
import Testimonials from "./components/test";        // naan kudutha feedback component
import LatestInsights from "./components/latestinghts"; // naan kudutha insights component
import ProjectInquiry from "./components/projectinquiry";
import Footer from "./components/contact";                 // naan kudutha footer component
import TopRated from "./components/toprated";

function App() {
  return (
    <>
    <TopRated/>
      <AboutSection />
      <WhyTrustUs />
      <ServiceSection />
      <ImpactSection />
      <TeamSection />
      <WorkingProcess />
      <Testimonials />
      <LatestInsights />
      <ProjectInquiry />
      <Footer />
    </>
  );
}

export default App;
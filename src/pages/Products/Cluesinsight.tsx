import React from "react";

import Hero from "../../components/Product/Cluesinsight/Hero";
import Challenge from "../../components/Product/Cluesinsight/Challenge";
import Features from "../../components/Product/Cluesinsight/Features";
import WhyUs from "../../components/Product/Cluesinsight/WhyUs";
import CTA from "../../components/Product/Cluesinsight/CTA";

const Cluesinsight: React.FC = () => {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <Hero />

      {/* Challenge Section */}
      <Challenge />

      {/* Features Section */}
      <Features />

      {/* Why Us Section */}
      <WhyUs />

      {/* Call To Action */}
      <CTA />
    </main>
  );
};

export default Cluesinsight;

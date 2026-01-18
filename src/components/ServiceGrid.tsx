import React from "react";
import ServiceCard from "./Services/Servicecard";

import appDev from "../assets/services/app-dev.png";
import webDev from "../assets/services/web-dev.png";

const ServicesGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      
      <ServiceCard
        title="App Development"
        image={appDev}
        variant="dark"
        description="We develop powerful mobile and web apps to meet diverse business needs. Our team builds intuitive, engaging apps for iOS, Android, and web platforms, enhancing user interaction and driving business growth with high-performance applications."
      />

      <ServiceCard
        title="Web Development"
        image={webDev}
        variant="blue"
        description="Tailored to meet your business needs, our web development services create robust, scalable, and secure websites. We use the latest technologies to deliver high-quality solutions, from simple brochure sites to complex web applications, ensuring exceptional user experiences from concept to deployment."
      />

    </div>
  );
};

export default ServicesGrid;

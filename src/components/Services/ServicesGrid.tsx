import React from "react";
import ServiceCard from "./Servicecard";

// images
import appDev from "../../assets/services/app-dev.png";
import webDev from "../../assets/services/web-dev.png";
import webDesign from "../../assets/services/web-design.png";
import softwareDev from "../../assets/services/software-dev.png";
import ecommerce from "../../assets/services/ecommerce.png";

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

      <ServiceCard
        title="Web Designing"
        image={webDesign}
        variant="light"
        description="Great websites start with great design. Our services focus on creating visually stunning, user-friendly interfaces that capture your brand’s essence. We blend aesthetics with usability to ensure your website stands out and provides a seamless user experience."
      />

      <ServiceCard
        title="Software Development"
        image={softwareDev}
        variant="light"
        description="We streamline business operations with end-to-end software development. Our services include requirement analysis, design, implementation, and support. We build reliable, scalable software tailored to your specific needs, whether desktop applications or enterprise software."
      />

      <ServiceCard
        title="E-commerce Development"
        image={ecommerce}
        variant="blue"
        description="Our e-commerce services create secure, scalable, and user-friendly platforms to boost sales and reach a broader audience. We handle shopping cart integration, payment gateways, inventory management, and more, ensuring a seamless shopping experience."
      />

    </div>
  );
};

export default ServicesGrid;

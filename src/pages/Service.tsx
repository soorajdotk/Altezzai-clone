import React from "react";
import ServicesGrid from "../components/Services/ServicesGrid";

const Services: React.FC = () => {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      {/* Page Heading */}
      <h1 className="mb-12 text-4xl font-bold text-gray-900">
        Our Services
      </h1>

      {/* Services Grid */}
      <ServicesGrid />
    </main>
  );
};

export default Services;

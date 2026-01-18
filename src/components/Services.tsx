import React from "react";
import { Link } from "react-router-dom";
import ServicesGrid from "./Services/ServicesGrid";

const Services: React.FC = () => {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      
      {/* Page Heading */}
      <h1 className="mb-12 text-4xl font-bold text-gray-900">
        Our Services
      </h1>

      {/* Services Grid */}
      <ServicesGrid />

      {/* View More Button */}
      <div className="mt-12 flex justify-center">
        <Link
          to="/services"
          className="
            bg-black text-white
            px-8 py-3
            rounded-full
            transition-transform duration-300 ease-out
            hover:scale-105 hover:bg-gray-800
          "
        >
          View More ↗
        </Link>
      </div>

    </main>
  );
};

export default Services;

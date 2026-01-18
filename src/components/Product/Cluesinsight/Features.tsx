import React from "react";
import FeatureCard from "./FeatureCard";

const Features: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <h2 className="mb-16 text-center text-4xl font-bold text-[#0b2230]">
        Features Designed for Efficiency
      </h2>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <FeatureCard
          title="Natural Language Queries"
          description="Use simple, everyday language to query the database"
        />

        <FeatureCard
          title="Customizable Filters"
          description="Filter by date, call type, or specific contacts"
        />

        <FeatureCard
          title="Data Visualization"
          description="Get insights through clear graphs and visual data presentations"
        />

        <FeatureCard
          title="AI-Powered Insights"
          description="Integrated with OpenAI’s framework for intelligent data retrieval"
        />
      </div>
    </section>
  );
};

export default Features;

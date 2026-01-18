import React from "react";
import { Link } from "react-router-dom";

const CTA: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 mb-20">
      {/* CTA Card */}
      <div className="bg-[#073b4c] rounded-3xl px-12 py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
        
        {/* Left Content */}
        <div className="max-w-xl">
          <h2 className="mb-4 text-4xl font-bold text-white">
            Get Started with Cluesinsight Today
          </h2>

          <p className="text-lg leading-relaxed text-gray-200">
            Ready to transform your investigative process? Contact us now to book a demo or request pricing.
          </p>
        </div>

        {/* Right Buttons */}
        <div className="flex gap-4">
          
          {/* Contact Us - Outline Rectangle */}
          <Link to="/contact">
            <button
              type="button"
              className="
                px-8 py-3
                border border-white
                text-white font-medium
                rounded-lg
                transition
                hover:bg-white hover:text-[#073b4c]
              "
            >
              Contact Us
            </button>
          </Link>

          {/* Request Demo - Filled Rectangle */}
          <Link to="/contact">
            <button
              type="button"
              className="
                px-8 py-3
                bg-[#2f9cab]
                text-white font-medium
                rounded-lg
                transition
                hover:bg-[#238a98]
              "
            >
              Request a Demo
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;

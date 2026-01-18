import React from "react";
import { Link } from "react-router-dom";

import heroMain from "../../../assets/products/cluesinsight/hero/main.jpg";
import heroHover from "../../../assets/products/cluesinsight/hero/hover.jpg";

const Hero: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto grid grid-cols-1 items-center gap-16 px-6 py-24 lg:grid-cols-2">
      
      {/* LEFT CONTENT */}
      <div>
        <h1 className="mb-6 text-5xl font-bold leading-tight text-[#0b2230]">
          Transforming Data Analysis for
          <br />
          Investigative Agencies
        </h1>

        <p className="mb-8 max-w-xl text-lg text-gray-700">
          Cluesinsight makes analyzing large volumes of call data fast, easy,
          and efficient for investigators, reducing time and effort with its
          user-friendly interface and AI-driven insights.
        </p>

        <div className="mt-8 flex gap-4">
          <Link to="/contact">
            <button
              type="button"
              className="
                rounded-lg
                border border-teal-600
                px-6 py-3
                text-teal-600
                transition
                hover:bg-teal-50
              "
            >
              Contact Us
            </button>
          </Link>

          <Link to="/contact">
            <button
              type="button"
              className="
                rounded-lg
                bg-teal-600
                px-6 py-3
                text-white
                transition
                hover:bg-teal-700
              "
            >
              Request a Demo
            </button>
          </Link>
        </div>
      </div>

      {/* RIGHT IMAGE SECTION */}
      <div className="relative mx-auto w-full max-w-2xl">

        {/* MAIN IMAGE */}
        <img
          src={heroMain}
          alt="Cluesinsight main"
          className="
            relative bottom-6 z-20
            w-[105%]
            transition-transform duration-500 ease-out
            hover:scale-105
          "
        />

        {/* HOVER IMAGE */}
        <img
          src={heroHover}
          alt="Cluesinsight hover"
          className="
            absolute left-16 top-16 z-10
            w-[105%]
            transition-all duration-500 ease-out
            hover:z-30 hover:scale-105
          "
        />
      </div>

    </section>
  );
};

export default Hero;

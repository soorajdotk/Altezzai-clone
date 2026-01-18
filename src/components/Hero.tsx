import React from "react";
import { Link } from "react-router-dom";

const Hero: React.FC = () => {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Empowering Businesses with Innovative Digital Solutions
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Our digital solutions help businesses grow and succeed online
            through a range of services including web development, mobile app
            development, and desktop software development.
          </p>

          <Link to="/contact">
            <button
              type="button"
              className="
                mt-8
                bg-black text-white
                px-10 py-4
                rounded-full
                flex items-center gap-2
                transition-transform duration-300 ease-out
                hover:scale-110 hover:bg-gray-800
              "
            >
              Let&apos;s Talk <span>↗</span>
            </button>
          </Link>
        </div>

        {/* Right */}
        <div className="flex justify-center w-[110%]">
          <img
            src="/images/hero/hero.png"
            alt="Hero illustration"
            className="w-full max-w-md"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;

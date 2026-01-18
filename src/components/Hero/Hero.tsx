// pages/Home.tsx
import React from 'react';
import { useNavigate } from "react-router-dom";
import heroimage from "../../assets/heroimage.png"; 

const Hero: React.FC = () => {
  const navigate = useNavigate();  // Move this here (top level of the component)

  return (
    <section className="bg-white">
      <div className="mx-auto px-6 sm:px-12 lg:px-16 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div className="space-y-8">

          {/* HEADING */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black leading-tight">
            Empowering <br />
            Businesses with <br />
            Innovative Digital <br />
            Solutions
          </h1>

          {/* DESCRIPTION */}
          <p className="text-gray-600 max-w-xl leading-relaxed">
            Our digital solutions help businesses grow and succeed online
            through a range of services including web development, mobile
            app development, and desktop software development.
          </p>

          {/* CTA BUTTON */}
          <button
            onClick={() => navigate("/contact")}
            className="bg-black text-white t px-12 py-3 rounded-full text-sm
                       flex items-center gap-2
                       transition-all duration-500 ease-in-out
                       hover:bg-black hover:scale-105"
          >
            Let’s Talk
            <span className="text-lg">↗</span>
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center lg:justify-end">
          <img
            src={heroimage}
            alt="Digital Solutions Illustration"
            className="w-full max-w-lg transition-transform"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
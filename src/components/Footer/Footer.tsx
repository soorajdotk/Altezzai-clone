import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#0b1620] text-white">
      
      {/* CONTACT INFO (ABOVE LINE) */}
      <div className="max-w-7xl mx-auto px-6 pt-8 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-20 text-gray-400 justify-center">
          
          {/* Mail */}
          <div className="flex flex-col items-center gap-3 group">
            <div
              className="
                w-10 h-10
                bg-[#2f9db3]
                rounded-full
                flex items-center justify-center
                transition-all duration-300 ease-out
                group-hover:scale-110
                group-hover:-translate-y-1
              "
            >
              <img
                src="/images/footer/mail.svg"
                alt="Mail"
                className="w-5 h-5"
              />
            </div>
            <span className="text-sm">
              enquiry@altezzai.com
            </span>
          </div>

          {/* Location */}
          <div className="flex flex-col items-center gap-3 group">
            <div
              className="
                w-10 h-10
                bg-[#2f9db3]
                rounded-full
                flex items-center justify-center
                transition-all duration-300 ease-out
                group-hover:scale-110
                group-hover:-translate-y-1
              "
            >
              <img
                src="/images/footer/location.svg"
                alt="Location"
                className="w-5 h-5"
              />
            </div>
            <span className="text-sm whitespace-nowrap transition group-hover:text-white">
              Kannur University Campus Mangattuparamba
            </span>
          </div>

        </div>
      </div>

      {/* DIVIDER */}
      <div className="border-t border-gray-700 max-w-7xl mx-auto" />

      {/* MAIN FOOTER ROW */}
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 items-center">

        {/* Logo */}
        <div>
          <img
            src="/images/footer/altezzai-logo.png"
            alt="Altezzai"
            className="w-24 mb-1"
          />
          <p className="text-gray-400 text-sm">
            Startup by Dept. IT Kannur University
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-6 md:mt-0">
          {[
            "/images/footer/instagram.svg",
            "/images/footer/github.svg",
            "/images/footer/linkedin.svg",
          ].map((icon: string, index: number) => (
            <div
              key={index}
              className="
                w-10 h-10
                border border-gray-600
                rounded-full
                flex items-center justify-center
                cursor-pointer
                transition
                hover:border-white
              "
            >
              <img src={icon} alt="social icon" className="w-5 h-5" />
            </div>
          ))}
        </div>

        {/* Links */}
        <div className="flex flex-col gap-2 md:items-end text-gray-300 mt-6 md:mt-0">
          <Link to="/about" className="transition hover:text-[#2f9db3]">
            About Us
          </Link>
          <Link to="/services" className="transition hover:text-[#2f9db3]">
            Services
          </Link>
          <Link to="/works" className="transition hover:text-[#2f9db3]">
            Our Work
          </Link>
          <Link to="/team" className="transition hover:text-[#2f9db3]">
            Our Team
          </Link>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="py-5 text-center text-sm text-gray-500">
          © 2024 Altezzai LLP. All rights reserved
        </div>
      </div>

    </footer>
  );
};

export default Footer;

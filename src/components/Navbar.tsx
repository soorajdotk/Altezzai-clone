import React from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/hero/altezzai-logo.png";

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="Altezzai - Startup by Dept. IT Kannur University"
            className="
              h-12 w-auto
              transition-transform duration-500 ease-out
              hover:scale-105
            "
          />
        </Link>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">

          {[
            { to: "/", label: "Home" },
            { to: "/about", label: "About Us" },
            { to: "/services", label: "Services" },
            { to: "/works", label: "Our Work" },
            { to: "/team", label: "Our Team" },
          ].map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }: { isActive: boolean }) =>
                  `pb-1 ${
                    isActive
                      ? "text-black border-b-2 border-black"
                      : "hover:text-primary"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}

          {/* Product Dropdown */}
          <li className="relative group">
            <span className="cursor-pointer hover:text-primary">
              Our Product
            </span>

            <div
              className="
                absolute left-0 top-full mt-3 w-44
                bg-white shadow-lg rounded-xl
                opacity-0 invisible
                group-hover:opacity-100 group-hover:visible
                transition-all duration-200
              "
            >
              <ul className="py-2">
                <Link
                  to="/products/cluesinsight"
                  className="block px-6 py-3 transition hover:text-sky-500"
                >
                  Cluesinsight
                </Link>
                <Link
                  to="/products/SmartSchool"
                  className="block px-6 py-3 transition hover:text-sky-500"
                >
                  SmartSchool
                </Link>
                <Link
                  to="/products/Shopunker"
                  className="block px-6 py-3 transition hover:text-sky-500"
                >
                  Shopyunker
                </Link>
              </ul>
            </div>
          </li>

          {/* Contact Button */}
          <Link
            to="/contact"
            className="
              hidden md:block
              bg-black text-white
              px-6 py-2 rounded-full
              transition-transform duration-300 ease-out
              hover:bg-gray-800 hover:scale-110
            "
          >
            Contact Us
          </Link>

        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

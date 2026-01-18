import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";

const Header = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);

  // Active / hover nav styles
  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "border-b-2 border-black pb-1"
      : "text-black transition-colors duration-300 ease-in-out hover:text-blue-500";

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      {/* MAIN NAVBAR */}
      <div className="mx-auto flex items-center justify-between px-6 py-6 sm:px-12 lg:px-16">

        {/* LOGO */}
        <NavLink to="/" className="flex items-center cursor-pointer">
          <img
            src={logo}
            alt="AltezzAi Logo"
            className="h-12 transition-transform duration-300 ease-in-out hover:scale-105"
          />
        </NavLink>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-8">

          {/* NAV LINKS */}
          <nav className="flex gap-8 text-base font-normal">
            <NavLink to="/" className={navItemClass}>
              Home
            </NavLink>

            <NavLink to="/about" className={navItemClass}>
              About Us
            </NavLink>

            <NavLink to="/services" className={navItemClass}>
              Services
            </NavLink>

            <NavLink to="/works" className={navItemClass}>
              Our Work
            </NavLink>

            <NavLink to="/teams" className={navItemClass}>
              Our Team
            </NavLink>

            {/* PRODUCT DROPDOWN */}
            <div
              className="relative"
              onMouseEnter={() => setProductOpen(true)}
              onMouseLeave={() => setProductOpen(false)}
            >
              <span className="cursor-pointer text-black transition-colors duration-300 hover:text-blue-500">
                Our Product
              </span>

              {productOpen && (
                <div className="absolute top-full left-0 mt-3 w-44 rounded-xl bg-white border border-gray-200 shadow-lg z-50 animate-fade-in">
                  <ul className="py-2 text-sm">
                    {["Cluesinsight", "Smart School", "Shopynker"].map(
                      (item) => (
                        <li
                          key={item}
                          onClick={() => navigate("/product")}
                          className="px-4 py-2 cursor-pointer text-gray-700 transition-colors duration-200 hover:text-cyan-500"
                        >
                          {item}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}
            </div>
          </nav>

          {/* CONTACT BUTTON */}
          <button
            onClick={() => navigate("/contact")}
            className="bg-black text-white px-5 py-2 rounded-full text-sm
                       transition-all duration-300 ease-in-out
                       hover:bg-gray-800 hover:scale-105"
          >
            Contact Us
          </button>
        </div>

        {/* MOBILE MENU ICON */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden px-6 py-8 flex flex-col gap-6 border-t border-gray-100 bg-white text-base">
          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>
            About Us
          </NavLink>
          <NavLink to="/services" onClick={() => setMenuOpen(false)}>
            Services
          </NavLink>
          <NavLink to="/works" onClick={() => setMenuOpen(false)}>
            Our Work
          </NavLink>
          <NavLink to="/teams" onClick={() => setMenuOpen(false)}>
            Our Team
          </NavLink>
          <NavLink to="/teams" onClick={() => setMenuOpen(false)}>
            Our Product
          </NavLink>

          <button
            onClick={() => {
              setMenuOpen(false);
              navigate("/contact");
            }}
            className="mt-4 bg-black text-white py-3 rounded-full text-center
                       transition-all duration-300 hover:bg-gray-800"
          >
            Contact Us
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;

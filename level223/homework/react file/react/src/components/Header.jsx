import React from "react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../../public/imgs/logo.png";
import acc from "../../public/imgs/acc.svg";

function Header() {
  const [scroled, setScroled] = useState(false);

  useEffect(() => {
    const onScrol = () => setScroled(window.scrollY > 18);
    onScrol();
    window.addEventListener("scroll", onScrol, { passive: true });
    return () => window.removeEventListener("scroll", onScrol);
  });

  return (
    <>
      <header
        className={`px-40 flex justify-between fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scroled
            ? "bg-[#0b192c]/90 backdrop-blur-md border-b border-[#c9ad6a]/25 py-3 shadow-lg"
            : "bg-[#0b192c]/0 border-0 border-transparent py-5"
        }`}
      >
        <NavLink to="/" className="flex items-center gap-3">
          <img src={logo} alt="" className="w-10" />
          <h2 className="text-[#c5a75f] text-2xl">MERIDIAN BANK</h2>
        </NavLink>

        <nav className="flex gap-13 items-center">
          <div className="flex gap-10 text-[#c5a75f] text-md">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `relative py-2 font-serif text-[17px] tracking-wide transition-colors duration-200 ${
                  isActive
                    ? "text-[#E6D09A] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#C9AD6A]"
                    : "text-[#C9AD6A]/85 hover:text-[#E6D09A]"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/service"
              className={({ isActive }) =>
                `relative py-2 font-serif text-[17px] tracking-wide transition-colors duration-200 ${
                  isActive
                    ? "text-[#E6D09A] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#C9AD6A]"
                    : "text-[#C9AD6A]/85 hover:text-[#E6D09A]"
                }`
              }
            >
              Service
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `relative py-2 font-serif text-[17px] tracking-wide transition-colors duration-200 ${
                  isActive
                    ? "text-[#E6D09A] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#C9AD6A]"
                    : "text-[#C9AD6A]/85 hover:text-[#E6D09A]"
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/resourses"
              className={({ isActive }) =>
                `relative py-2 font-serif text-[17px] tracking-wide transition-colors duration-200 ${
                  isActive
                    ? "text-[#E6D09A] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#C9AD6A]"
                    : "text-[#C9AD6A]/85 hover:text-[#E6D09A]"
                }`
              }
            >
              Resourses
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `relative py-2 font-serif text-[17px] tracking-wide transition-colors duration-200 ${
                  isActive
                    ? "text-[#E6D09A] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#C9AD6A]"
                    : "text-[#C9AD6A]/85 hover:text-[#E6D09A]"
                }`
              }
            >
              Contact
            </NavLink>
          </div>
          <Link to="/accaunt">
            <img src={acc} alt="" className="w-8.5" />
          </Link>
        </nav>
      </header>
    </>
  );
}

export default Header;

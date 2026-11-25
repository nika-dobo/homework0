import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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
        <div className="flex items-center gap-3">
          <img src={logo} alt="" className="w-10" />
          <h2 className="text-[#c5a75f] text-2xl">MERIDIAN BANK</h2>
        </div>

        <nav className="flex gap-13 items-center">
          <div className="flex gap-10 text-[#c5a75f] text-md">
            <Link to="/">Home</Link>
            <Link to="/service">Service</Link>
            <Link to="/about">About</Link>
            <Link to="/resourses">Resourses</Link>
            <Link to="/contact">Contact</Link>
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

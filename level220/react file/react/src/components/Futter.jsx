import React from "react";
import logo from "../../public/imgs/logo.png";
import { Link } from "react-router-dom";

function Futter() {
  return (
    <div className="border-t border-[#C9AD6A]/25 py-5 z-2 px-40">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src={logo} alt="" className="w-20" />
          <h2 className="text-[#c5a75f] text-2xl">MERIDIAN BANK</h2>
        </div>

        <nav className="flex gap-15 text-[#c5a75f] text-md">
          <div className="flex gap-5">
            <Link to="/">Home</Link>
            <Link to="/service">Service</Link>
            <Link to="/about">About</Link>
            <Link to="/resourses">Resourses</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <p className="text-lg">Everything with us</p>
        </nav>
      </div>

      <div className="flex gap-10 text-[#c5a75f] text-md justify-between w-full">
        <p>2026 Meridian Bank. All right reserved</p>
        <div className="flex gap-5 ">
          <p>Privacy</p>
          <p>Terms</p>
          <p>Sitemap</p>
        </div>
      </div>
    </div>
  );
}

export default Futter;

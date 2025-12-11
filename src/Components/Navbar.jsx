import React, { useState } from "react";
import { Link, Links } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-4xl font-bold text-blue-700">
            <span className="text-lime-500">JOURNEY</span>VISTA
          </h1>

          <ul className="hidden md:flex space-x-8 text-gray-700 font-semibold ">
            <li>
            <Link to="/" className="inline-block hover:text-blue-600  cursor-pointer active:underline active:underline-offset-2 active:decoration-rose-400 transition duration-300 transform hover:scale-105">
              HOME  
            </Link>
            </li>
            <li>
            <Link to="/packages" className="inline-block hover:text-blue-600  cursor-pointer active:underline active:underline-offset-2 active:decoration-rose-400 transition duration-300 transform hover:scale-105">
              PACKAGES 
            </Link>
            </li>
           <li>
            <Link to="/highlights" className="inline-block hover:text-blue-600  cursor-pointer active:underline active:underline-offset-2 active:decoration-rose-400 transition duration-300 transform hover:scale-105">
              HIGHLIGHTS 
            </Link>
            </li>
            <li>
            <Link to="/contact" className="inline-block hover:text-blue-600  cursor-pointer active:underline active:underline-offset-2 active:decoration-rose-400 transition duration-300 transform hover:scale-105">
                CONTACT 
            </Link>
            </li>
          </ul>

          <div
            className="md:hidden text-gray-700 text-3xl cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </div>
        </div>

        {open && (
          <div className="md:hidden bg-white shadow-lg px-6 py-4 text-gray-700 font-semibold">
            <ul className="space-y-4 ">
            <li>
            <Link to="/" className="active:text-blue-600 transform active:scale-105 transition duration-300 cursor-pointer">
              HOME
            </Link>
            </li>
            <li>
            <Link to="/packages" className="active:text-blue-600 transform active:scale-105 transition duration-300 cursor-pointer">
              PACKAGES
            </Link>
            </li>
            <li>
            <Link to="/highlights" className="active:text-blue-600 transform active:scale-105 transition duration-300 cursor-pointer">
              HIGHLIGHTS
            </Link>
            </li>
            <li>
            <Link to="/contact" className="active:text-blue-600 transform active:scale-105 transition duration-300 cursor-pointer">
              CONTACT
            </Link>
            </li>
            </ul>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;

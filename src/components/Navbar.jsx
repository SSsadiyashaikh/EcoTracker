import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isActive = (path) => location.pathname === path;
  const getPathForItem = (item) => {
    const slug = item
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");
    return `/${slug === "home" ? "" : slug}`;
  };
  return (
    <nav className="bg-white/80 backdrop-blur-xl border-b border-green-200 shadow-lg sticky top-0 z-50">
      <div className="w-full px-4 sm:px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl sm:text-3xl font-bold text-green-700 hover:scale-105 transition-transform duration-300 mr-auto">
          🌿 EcoTracker
        </Link>

        <button
          className="md:hidden p-2 rounded-lg border border-green-200 text-green-700 hover:bg-green-50"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}>
          {isOpen ? <span>✖</span> : <span>☰</span>}
        </button>

        <div className="hidden md:flex space-x-6 font-medium items-center">
          {[
            "Home",
            "Dashboard",
            "Sustainability",
            "Social Impact",
            "Community Care",
            "Report",
            "About",
          ].map((item) => {
            const path = getPathForItem(item);
            return (
              <Link
                key={item}
                to={path}
                className={`relative group transition-colors duration-300 px-3 py-2 rounded-lg hover:bg-green-50 ${
                  isActive(path)
                    ? "text-red-500"
                    : "text-gray-700 hover:text-green-700"
                }`}>
                {item}
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300"></span>
              </Link>
            );
          })}
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-green-100 bg-white/95">
          <div className="w-full px-4 sm:px-6 py-3 flex flex-col space-y-2">
            {[
              "Home",
              "Dashboard",
              "Sustainability",
              "Social Impact",
              "Community Care",
              "Report",
              "About",
            ].map((item) => {
              const path = getPathForItem(item);
              return (
                <Link
                  key={item}
                  to={path}
                  onClick={() => setIsOpen(false)}
                  className={`${
                    isActive(path)
                      ? "text-red-500"
                      : "text-gray-700 hover:text-green-700"
                  } px-3 py-2 rounded-lg hover:bg-green-50`}>
                  {item}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-green-700 to-emerald-800 text-white text-center py-5 sm:py-6 mt-auto shadow-2xl">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <p className="text-base sm:text-lg font-medium drop-shadow-lg">
          © {new Date().getFullYear()} EcoTrack — Together for a sustainable
          future 🌿
        </p>
      </div>
    </footer>
  );
};

export default Footer;

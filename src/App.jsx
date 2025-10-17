import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Sustainability from "./pages/Sustainability";
import SocialImpact from "./pages/SocialImpact";
import CommunityCare from "./pages/CommunityCare";
import Report from "./pages/Report";
import About from "./pages/About";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 to-green-100">
      <Navbar /> {/* Appears on all pages */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/user" element={<UserDashboard />} />
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/social-impact" element={<SocialImpact />} />
          <Route path="/community-care" element={<CommunityCare />} />
          <Route path="/report" element={<Report />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer /> {/* Appears on all pages */}
    </div>
  );
}

export default App;

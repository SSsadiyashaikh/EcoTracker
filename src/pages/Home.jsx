import React from "react";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import CityInsights from "../components/CityInsights";
import GovernmentWebsites from "../components/GovernmentWebsites";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 to-green-100">
      {/* Hero Section */}
      <Hero />

      {/* Know Your City - Environmental Snapshot (always visible, not toggle) */}
      <section className="w-full py-10 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white/95 rounded-2xl shadow-md hover:shadow-xl transition-shadow hover:-translate-y-0.5 border border-green-100">
            <div className="p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-extrabold text-green-800 mb-4 text-center">
                Know Your City – Environmental Snapshot
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 text-gray-700">
                <div className="rounded-lg bg-green-50/60 p-4">
                  <p className="text-sm text-gray-500">Water Index (BOD level)</p>
                  <p className="text-lg sm:text-xl font-semibold text-green-700">3.5 mg/L</p>
                </div>
                <div className="rounded-lg bg-green-50/60 p-4">
                  <p className="text-sm text-gray-500">Air Quality Index (AQI)</p>
                  <p className="text-lg sm:text-xl font-semibold text-green-700">92</p>
                </div>
                <div className="rounded-lg bg-green-50/60 p-4">
                  <p className="text-sm text-gray-500">Percentage of Green Land</p>
                  <p className="text-lg sm:text-xl font-semibold text-green-700">14%</p>
                </div>
                <div className="rounded-lg bg-green-50/60 p-4">
                  <p className="text-sm text-gray-500">Cleanliness Ranking</p>
                  <p className="text-lg sm:text-xl font-semibold text-green-700">5th in India</p>
                </div>
                <div className="rounded-lg bg-green-50/60 p-4">
                  <p className="text-sm text-gray-500">EV Charging Stations</p>
                  <p className="text-lg sm:text-xl font-semibold text-green-700">150+</p>
                </div>
                <div className="rounded-lg bg-green-50/60 p-4">
                  <p className="text-sm text-gray-500">Waste Mgmt & Recycling</p>
                  <p className="text-lg sm:text-xl font-semibold text-green-700">65% waste processed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Government & NGO Links (own toggle, remove older show toggle) */}
      <section className="w-full py-6 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white/95 rounded-2xl shadow-md border border-green-100 p-6 sm:p-8">
            <GovernmentWebsites embedded={false} defaultOpen={false} title="Government & NGO Links" />
          </div>
        </div>
      </section>

      {/* Events & Calendar section */}
      <section className="w-full py-10 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white/95 rounded-2xl shadow-md hover:shadow-xl transition-shadow border border-green-100">
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <h3 className="text-xl sm:text-2xl font-extrabold text-green-800">
                  Events & Calendar
                </h3>
              </div>

              {/* Upcoming event highlight */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-green-100 bg-green-50/60 p-5">
                  <div className="text-xs uppercase tracking-wide text-green-600 font-semibold mb-1">
                    Upcoming Event
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">
                    🧼 Local Cleanliness Campaign: Swachh Bharat Abhiyan
                  </h4>
                  <div className="text-sm text-gray-700 space-y-1">
                    <div>📅 May 10, 2026</div>
                    <div>🕐 8:00 AM - 11:00 AM</div>
                    <div>📍 Central Market Area & Surrounding Lanes</div>
                  </div>
                  <Link
                    to="/community-care"
                    className="mt-3 inline-flex items-center justify-center rounded-md bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 text-sm">
                    Register / Learn more
                  </Link>
                </div>

                {/* Secondary: quick links to Community Care, Social Impact, Sustainability */}
                <div className="rounded-2xl border border-green-100 bg-emerald-50/60 p-5">
                  <h4 className="text-lg font-bold text-gray-800 mb-2">
                    Explore More Initiatives
                  </h4>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      to="/community-care"
                      className="flex-1 inline-flex items-center justify-center rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 text-sm">
                      Community Care
                    </Link>
                    <Link
                      to="/social-impact"
                      className="flex-1 inline-flex items-center justify-center rounded-md bg-green-700 hover:bg-green-800 text-white font-semibold px-4 py-2 text-sm">
                      Social Impact
                    </Link>
                    <Link
                      to="/sustainability"
                      className="flex-1 inline-flex items-center justify-center rounded-md bg-green-600/80 hover:bg-green-700 text-white font-semibold px-4 py-2 text-sm">
                      Sustainability
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

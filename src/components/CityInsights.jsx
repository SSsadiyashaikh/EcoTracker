import React, { useState } from "react";

const CityInsights = () => {
  const [open, setOpen] = useState(false);

  return (
    <section className="w-full py-10 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-lg border border-green-300 bg-white px-5 py-3 text-green-800 font-semibold shadow-sm hover:bg-green-50 hover:shadow md:text-base text-sm transition-colors">
            {open ? "Hide" : "Show"} Know Your City
            <span
              className={`transition-transform ${
                open ? "rotate-180" : "rotate-0"
              }`}>
              ▼
            </span>
          </button>
        </div>

        <div
          className={`mt-6 transition-all duration-300 ease-out overflow-hidden ${
            open
              ? "max-h-[1000px] opacity-100 translate-y-0"
              : "max-h-0 opacity-0 -translate-y-1"
          }`}>
          <div className="bg-white/95 rounded-2xl shadow-md hover:shadow-xl transition-shadow will-change-transform hover:-translate-y-0.5 border border-green-100">
            <div className="p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-extrabold text-green-800 mb-4 text-center">
                Know Your City – Environmental Insights
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-gray-700">
                <div className="rounded-lg bg-green-50/60 p-4">
                  <p className="text-sm text-gray-500">
                    Water Index (BOD level)
                  </p>
                  <p className="text-lg sm:text-xl font-semibold text-green-700">
                    3.5 mg/L
                  </p>
                </div>

                <div className="rounded-lg bg-green-50/60 p-4">
                  <p className="text-sm text-gray-500">
                    Air Quality Index (AQI)
                  </p>
                  <p className="text-lg sm:text-xl font-semibold text-green-700">
                    92
                  </p>
                </div>

                <div className="rounded-lg bg-green-50/60 p-4">
                  <p className="text-sm text-gray-500">
                    Percentage of Green Land
                  </p>
                  <p className="text-lg sm:text-xl font-semibold text-green-700">
                    14%
                  </p>
                </div>

                <div className="rounded-lg bg-green-50/60 p-4">
                  <p className="text-sm text-gray-500">Cleanliness Ranking</p>
                  <p className="text-lg sm:text-xl font-semibold text-green-700">
                    5th in India
                  </p>
                </div>

                <div className="rounded-lg bg-green-50/60 p-4">
                  <p className="text-sm text-gray-500">EV Charging Stations</p>
                  <p className="text-lg sm:text-xl font-semibold text-green-700">
                    150+
                  </p>
                </div>

                <div className="rounded-lg bg-green-50/60 p-4">
                  <p className="text-sm text-gray-500">
                    Waste Mgmt & Recycling
                  </p>
                  <p className="text-lg sm:text-xl font-semibold text-green-700">
                    65% waste processed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CityInsights;

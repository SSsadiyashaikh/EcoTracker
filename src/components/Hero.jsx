import React from "react";

const Hero = () => {
  return (
    <section
      className="relative flex flex-col items-center justify-center text-center min-h-[60vh] sm:min-h-[70vh] md:min-h-[80vh] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/2020381/pexels-photo-2020381.jpeg?cs=srgb&dl=pexels-tom-fisk-2020381.jpg&fm=jpg')",
      }}>
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-emerald-900/40 to-green-900/40"></div>

      <div className="relative z-10 max-w-4xl w-full px-4 sm:px-6">
        <div className="group rounded-2xl border border-white/20 bg-white/10 shadow-lg transition-all duration-200 hover:shadow-2xl hover:-translate-y-0.5">
          <div className="p-6 sm:p-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-3 sm:mb-4 leading-tight text-white">
              Build a cleaner, safer city — together
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-100">
              Report issues, join campaigns, donate, volunteer, and learn — all in one place.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import React from 'react';
import { Compass, Sparkles, Globe, ShieldCheck } from 'lucide-react';

export const SplitFeaturesSection: React.FC = () => {
  return (
    <section
      id="split-features-section"
      className="relative w-full bg-transparent text-white py-24 sm:py-32 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0066FF] px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15">
            The concierge promise
          </span>
          <h2 className="text-3xl sm:text-5xl font-medium text-white tracking-tight mt-4">
            Designed for ease & wonder
          </h2>
          <p className="text-sm sm:text-base text-white/70 mt-3 font-normal leading-relaxed">
            Four quiet systems behind every itinerary — so Paris feels personal, paced, and unhurried.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          <div className="lg:col-span-4 flex flex-col gap-6 items-center lg:items-end">
            <div
              id="feature-card-1"
              className="w-full sm:w-[320px] md:w-[340px] bg-white/[0.07] hover:bg-white/[0.12] transition-all duration-300 backdrop-blur-2xl border border-white/20 rounded-2xl p-5 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]"
            >
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-md mb-2.5">
                <Compass className="w-4 h-4 text-[#0066FF]" />
              </div>
              <h3 className="text-base sm:text-lg font-medium text-white tracking-tight">
                Local guides
              </h3>
              <p className="text-white/90 text-xs sm:text-[13px] font-normal leading-relaxed mt-1.5">
                Historians, chefs, and flâneurs who open rooms and streets most visitors never see.
              </p>
            </div>

            <div
              id="feature-card-2"
              className="w-full sm:w-[320px] md:w-[340px] bg-white/[0.07] hover:bg-white/[0.12] transition-all duration-300 backdrop-blur-2xl border border-white/20 rounded-2xl p-5 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]"
            >
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-md mb-2.5">
                <Sparkles className="w-4 h-4 text-[#0066FF] fill-[#0066FF]" />
              </div>
              <h3 className="text-base sm:text-lg font-medium text-white tracking-tight">
                Curated hours
              </h3>
              <p className="text-white/90 text-xs sm:text-[13px] font-normal leading-relaxed mt-1.5">
                Itineraries with breathing room — café pauses, golden hour, and no rushed checklists.
              </p>
            </div>
          </div>

          <div
            id="center-visual-reserved-space"
            className="lg:col-span-4 w-full h-[220px] sm:h-[320px] lg:h-[440px]"
            aria-label="Empty visual space"
          />

          <div className="lg:col-span-4 flex flex-col gap-6 items-center lg:items-start">
            <div
              id="feature-card-3"
              className="w-full sm:w-[320px] md:w-[340px] bg-white/[0.07] hover:bg-white/[0.12] transition-all duration-300 backdrop-blur-2xl border border-white/20 rounded-2xl p-5 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]"
            >
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-md mb-2.5">
                <Globe className="w-4 h-4 text-[#0066FF]" />
              </div>
              <h3 className="text-base sm:text-lg font-medium text-white tracking-tight">
                Seamless arrivals
              </h3>
              <p className="text-white/90 text-xs sm:text-[13px] font-normal leading-relaxed mt-1.5">
                Airport to apartment, timed to your flight, with a host waiting when you land.
              </p>
            </div>

            <div
              id="feature-card-4"
              className="w-full sm:w-[320px] md:w-[340px] bg-white/[0.07] hover:bg-white/[0.12] transition-all duration-300 backdrop-blur-2xl border border-white/20 rounded-2xl p-5 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]"
            >
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-md mb-2.5">
                <ShieldCheck className="w-4 h-4 text-[#0066FF]" />
              </div>
              <h3 className="text-base sm:text-lg font-medium text-white tracking-tight">
                Quiet support
              </h3>
              <p className="text-white/90 text-xs sm:text-[13px] font-normal leading-relaxed mt-1.5">
                A private line for reservations, last-minute tickets, and anything the city throws at you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

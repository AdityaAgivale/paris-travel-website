import React from 'react';
import { Compass, Sparkles } from 'lucide-react';

export const BottomCards: React.FC = () => {
  return (
    <footer id="bottom-cards-section" className="w-full px-6 sm:px-10 lg:px-16 pb-8 pt-2 z-10 shrink-0">
      <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 sm:gap-6 max-w-6xl mx-auto">
        <div
          id="card-authentic-paris"
          className="w-full sm:w-[320px] md:w-[340px] bg-white/[0.07] hover:bg-white/[0.12] transition-all duration-300 backdrop-blur-2xl border border-white/20 rounded-2xl p-4 sm:p-5 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] shrink-0"
        >
          <div
            id="icon-card-1-pill"
            className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-md mb-2.5"
          >
            <Compass className="w-4 h-4 text-[#0066FF]" />
          </div>

          <h3
            id="title-card-1"
            className="text-sm sm:text-base font-medium text-white tracking-tight"
          >
            Authentic Paris Experiences
          </h3>

          <p
            id="desc-card-1"
            className="text-white/90 text-xs sm:text-[13px] font-normal leading-relaxed mt-1.5"
          >
            Discover hidden cafés, charming streets, and iconic landmarks with expert local
            guides who know the city best.
          </p>
        </div>

        <div
          id="card-stress-free"
          className="w-full sm:w-[320px] md:w-[340px] bg-white/[0.07] hover:bg-white/[0.12] transition-all duration-300 backdrop-blur-2xl border border-white/20 rounded-2xl p-4 sm:p-5 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] shrink-0"
        >
          <div
            id="icon-card-2-pill"
            className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-md mb-2.5"
          >
            <Sparkles className="w-4 h-4 text-[#0066FF] fill-[#0066FF]" />
          </div>

          <h3
            id="title-card-2"
            className="text-sm sm:text-base font-medium text-white tracking-tight"
          >
            Stress-Free Every Step
          </h3>

          <p
            id="desc-card-2"
            className="text-white/90 text-xs sm:text-[13px] font-normal leading-relaxed mt-1.5"
          >
            From airport transfers to curated itineraries, we handle every detail so you can
            simply enjoy your Paris adventure.
          </p>
        </div>
      </div>
    </footer>
  );
};

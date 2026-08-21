import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export const KineticStudioSection: React.FC = () => {
  return (
    <section
      id="kinetic-studio-section"
      className="relative w-full bg-transparent text-white pt-24 sm:pt-32 pb-28 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[#FF3B30] text-xs font-semibold uppercase tracking-wider mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B30] animate-pulse" />
          About atelier
        </div>

        <h2
          id="kinetic-studio-heading"
          className="text-3xl sm:text-5xl md:text-6xl font-medium text-white tracking-tight leading-[1.12] text-center"
        >
          <span className="inline-flex items-center gap-2">
            <span className="text-[#FF3B30] text-2xl sm:text-4xl inline-block select-none">✦</span>
            PARIS – is a travel
          </span>
          <br />
          atelier of local curators that
          <br />
          <span className="text-white/80">turns landmarks and hidden cafés</span>
          <br />
          <span className="text-white/80">into effortless, memorable days</span>
        </h2>

        <p
          id="kinetic-studio-subtext"
          className="text-xs sm:text-sm text-white/60 max-w-lg mt-6 text-center leading-relaxed font-normal"
        >
          We design private walks, river nights, and culinary hours with the same
          care a concierge gives a returning guest.
        </p>
      </div>

      <div className="max-w-7xl mx-auto mt-16 sm:mt-24">
        <div
          id="kinetic-cards-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start"
        >
          <div
            id="kinetic-card-1"
            className="group relative bg-white/[0.07] hover:bg-white/[0.12] transition-all duration-300 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 sm:p-7 min-h-[380px] sm:min-h-[420px] flex flex-col justify-between shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] lg:-translate-y-4"
          >
            <span className="px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs font-medium w-fit">
              Landmarks
            </span>
            <div className="mt-auto pt-8">
              <div className="w-2 h-2 rounded-full bg-[#FF3B30] mb-3 shadow-[0_0_10px_#FF3B30]" />
              <h3 className="text-lg sm:text-xl font-medium text-white tracking-tight leading-snug">
                Louvre, Eiffel
                <br />
                and Seine by night
              </h3>
              <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between">
                <a
                  href="#hero-banner-section"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-xs font-medium hover:bg-neutral-200 transition-colors shadow-md"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Explore tours</span>
                </a>
              </div>
            </div>
          </div>

          <div
            id="kinetic-card-2"
            className="group relative bg-white/[0.07] hover:bg-white/[0.12] transition-all duration-300 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 sm:p-7 min-h-[340px] sm:min-h-[370px] flex flex-col justify-between shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] lg:translate-y-6"
          >
            <span className="px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs font-medium w-fit">
              Hidden cafés
            </span>
            <div className="mt-auto pt-8">
              <div className="w-2 h-2 rounded-full bg-[#FF3B30] mb-3 shadow-[0_0_10px_#FF3B30]" />
              <h3 className="text-lg sm:text-xl font-medium text-white tracking-tight leading-snug">
                Montmartre courtyards
                <br />
                and secret tables
              </h3>
              <p className="text-white/70 text-xs sm:text-[13px] font-normal leading-relaxed mt-2.5">
                Neighborhood hours with hosts who know which door to knock on.
              </p>
            </div>
          </div>

          <div
            id="kinetic-card-3"
            className="group relative bg-white/[0.07] hover:bg-white/[0.12] transition-all duration-300 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 sm:p-7 min-h-[380px] sm:min-h-[420px] flex flex-col justify-between shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] lg:-translate-y-2"
          >
            <span className="px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs font-medium w-fit">
              Gastronomy
            </span>
            <div className="mt-auto pt-8">
              <div className="w-2 h-2 rounded-full bg-[#FF3B30] mb-3 shadow-[0_0_10px_#FF3B30]" />
              <h3 className="text-lg sm:text-xl font-medium text-white tracking-tight leading-snug">
                Culinary walks
                <br />
                and wine evenings
              </h3>
              <p className="text-white/70 text-xs sm:text-[13px] font-normal leading-relaxed mt-2.5">
                Markets, pastry counters, and cellars paced for pleasure, not checklists.
              </p>
            </div>
          </div>

          <div
            id="kinetic-card-4"
            className="group relative bg-white/[0.07] hover:bg-white/[0.12] transition-all duration-300 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 sm:p-7 min-h-[340px] sm:min-h-[370px] flex flex-col justify-between shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] lg:translate-y-8"
          >
            <span className="px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs font-medium w-fit">
              Concierge
            </span>
            <div className="mt-auto pt-8 relative">
              <div className="w-2 h-2 rounded-full bg-[#FF3B30] mb-3 shadow-[0_0_10px_#FF3B30]" />
              <h3 className="text-lg sm:text-xl font-medium text-white tracking-tight leading-snug pr-8">
                A dedicated team
                <br />
                behind every stay
              </h3>
              <p className="text-white/70 text-xs sm:text-[13px] font-normal leading-relaxed mt-2.5 pr-8">
                Transfers, reservations, and last-minute wishes handled quietly.
              </p>
              <div className="absolute right-0 bottom-0 w-10 h-10 rounded-full bg-white flex items-center justify-center text-black shadow-lg group-hover:scale-110 transition-transform">
                <Sparkles className="w-5 h-5 text-black" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

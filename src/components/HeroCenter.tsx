import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export interface HeroCenterProps {
  onCtaClick: () => void;
}

export const HeroCenter: React.FC<HeroCenterProps> = ({ onCtaClick }) => {
  return (
    <section
      id="hero-center-section"
      className="w-full flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-3 pb-3 z-10"
    >
      <h1
        id="hero-main-heading"
        className="text-3xl sm:text-4xl md:text-[54px] font-medium text-white tracking-[-0.02em] leading-[1.15] max-w-3xl mx-auto drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
      >
        Experience Paris Like
        <br />
        Never Before
      </h1>

      <p
        id="hero-subheading"
        className="text-sm sm:text-base text-white font-normal mt-3 max-w-lg sm:max-w-xl mx-auto leading-relaxed drop-shadow-[0_6px_16px_rgba(0,0,0,0.5)]"
      >
        From iconic landmarks to hidden cafés and unforgettable moments,
        <br className="hidden sm:inline" /> we create journeys that feel effortless and memorable
      </p>

      <div className="mt-4 sm:mt-5">
        <button
          id="btn-explore-tours"
          onClick={onCtaClick}
          className="group inline-flex items-center gap-2.5 bg-white text-black font-medium pl-5 pr-1.5 py-1.5 rounded-full shadow-lg hover:bg-neutral-100 transition-all duration-200 cursor-pointer active:scale-98"
        >
          <span className="text-xs sm:text-sm tracking-tight font-medium text-black">
            Explore tours
          </span>
          <span className="w-7 h-7 rounded-full bg-[#0066FF] flex items-center justify-center text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shadow-sm">
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </span>
        </button>
      </div>
    </section>
  );
};

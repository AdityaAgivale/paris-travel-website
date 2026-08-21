import React from 'react';

const partners = [
  { name: 'Air France', caption: 'Sky Partners' },
  { name: 'Le Meurice', caption: 'Palace Stay' },
  { name: 'Louvre', caption: 'Private Access' },
  { name: 'Seine Nights', caption: 'River Atelier' },
  { name: 'Relais', caption: 'Hidden Tables' },
];

export const TrustedBrandsSection: React.FC = () => {
  return (
    <section
      id="trusted-by-section"
      className="relative w-full bg-transparent text-white pt-20 sm:pt-28 pb-16 overflow-hidden flex flex-col justify-between"
    >
      <div className="absolute top-12 sm:top-16 left-1/2 -translate-x-1/2 w-[340px] sm:w-[520px] h-[220px] sm:h-[300px] bg-gradient-to-tr from-amber-600/20 via-rose-600/25 to-blue-500/10 blur-[90px] rounded-full pointer-events-none -z-0" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 text-center flex flex-col items-center">
        <h2
          id="trusted-brands-heading"
          className="font-serif-italic text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-normal text-white text-center leading-[1.08] tracking-tight select-none"
        >
          Proudly Trusted
          <br />
          by Travelers
          <br />
          <span className="inline-flex items-start">
            Across the World
            <sup
              className="text-[#FF2B2B] text-lg sm:text-2xl md:text-3xl font-sans not-italic ml-1 -mt-1 sm:-mt-2 font-bold inline-block"
              style={{ fontFamily: 'system-ui, sans-serif' }}
            >
              ®
            </sup>
          </span>
        </h2>

        <div
          id="trusted-brands-subtext"
          className="mt-6 sm:mt-8 text-center text-xs sm:text-[14px] text-white/90 max-w-lg leading-relaxed font-normal"
        >
          <p className="italic font-serif-italic text-sm sm:text-[16px] text-white tracking-wide mb-0.5">
            We've partnered with leading
          </p>
          <p className="text-white/80">houses, palaces, and local ateliers</p>
          <p className="text-white/80">to design journeys that feel effortless</p>
        </div>
      </div>

      <div className="w-full border-t border-white/15 mt-16 sm:mt-24 mb-10 sm:mb-12" />

      <div className="w-full max-w-6xl mx-auto px-6 sm:px-10">
        <div
          id="brand-logos-row"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 sm:gap-10 md:gap-12 items-center justify-items-center opacity-85 hover:opacity-100 transition-opacity"
        >
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex flex-col items-center justify-center hover:scale-105 transition-transform duration-200 cursor-default"
            >
              <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.18em] text-white uppercase leading-tight">
                {partner.name}
              </span>
              <span className="text-[7px] font-semibold tracking-[0.3em] text-white/70 uppercase mt-1">
                {partner.caption}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

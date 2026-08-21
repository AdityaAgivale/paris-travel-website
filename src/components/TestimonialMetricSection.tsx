import React from 'react';
import eiffelTowerImage from '../assets/eiffel-tower.png';

export const TestimonialMetricSection: React.FC = () => {
  return (
    <section
      id="testimonial-metric-section"
      className="relative w-full bg-transparent text-white py-20 sm:py-28 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <div
            id="testimonial-portrait-wrapper"
            className="lg:col-span-4 w-full h-[360px] sm:h-[440px] lg:h-auto min-h-[360px] rounded-3xl overflow-hidden border border-white/20 shadow-2xl relative group bg-neutral-900"
          >
            <img
              src={eiffelTowerImage}
              alt="Eiffel Tower at sunset"
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/20 rounded-3xl pointer-events-none" />
          </div>

          <div
            id="testimonial-metrics-card"
            className="lg:col-span-8 relative bg-gradient-to-br from-[#0038A8]/60 via-[#0055D4]/40 to-neutral-950/90 backdrop-blur-2xl border border-white/20 rounded-3xl p-7 sm:p-10 lg:p-12 flex flex-col justify-between shadow-[0_12px_40px_0_rgba(0,102,255,0.2)] overflow-hidden min-h-[440px]"
          >
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#0066FF]/30 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#0044CC]/20 blur-[100px] rounded-full pointer-events-none" />

            <div className="relative z-10">
              <p
                id="testimonial-quote"
                className="text-lg sm:text-2xl md:text-[26px] font-semibold text-white tracking-tight uppercase leading-[1.3] text-left"
              >
                «EVERY HOUR FELT EFFORTLESS — HIDDEN CAFÉS, A PRIVATE LOUVRE HOUR, AND A SEINE NIGHT THAT STILL FEELS LIKE A FILM»
              </p>
            </div>

            <div
              id="testimonial-stats-row"
              className="relative z-10 grid grid-cols-3 gap-4 sm:gap-8 my-8 sm:my-10 pt-4"
            >
              <div>
                <div className="text-2xl sm:text-4xl md:text-5xl font-medium text-white tracking-tight">
                  4.9
                </div>
                <div className="text-[11px] sm:text-xs text-white/70 uppercase tracking-wider font-medium mt-1.5 sm:mt-2">
                  Guest rating
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-4xl md:text-5xl font-medium text-white tracking-tight">
                  120+
                </div>
                <div className="text-[11px] sm:text-xs text-white/70 uppercase tracking-wider font-medium mt-1.5 sm:mt-2">
                  Private days designed
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-4xl md:text-5xl font-medium text-white tracking-tight">
                  20
                </div>
                <div className="text-[11px] sm:text-xs text-white/70 uppercase tracking-wider font-medium mt-1.5 sm:mt-2">
                  Arrondissements known
                </div>
              </div>
            </div>

            <div id="testimonial-author-block" className="relative z-10 pt-2">
              <div className="text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-white">
                — CHARLOTTE DUBOIS
              </div>
              <div className="text-xs text-white/70 font-normal mt-0.5">
                Three-night Paris stay
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

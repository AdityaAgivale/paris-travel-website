import React from 'react';
import { X, ArrowUpRight, Compass, Sparkles, MapPin, Coffee, ShieldCheck } from 'lucide-react';

export interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tab: string) => void;
  onOpenContact: () => void;
}

export const MenuDrawer: React.FC<MenuDrawerProps> = ({
  isOpen,
  onClose,
  onSelectTab,
  onOpenContact,
}) => {
  if (!isOpen) return null;

  const links = [
    { title: 'Home', desc: 'Experience Paris like never before', tab: 'Home', icon: Sparkles },
    { title: 'Experiences', desc: 'Hidden cafés, charming streets & secret courtyards', tab: 'Experiences', icon: Coffee },
    { title: 'Tours', desc: 'Guided walks, iconic landmarks & river cruises', tab: 'Tours', icon: Compass },
    { title: 'About us', desc: 'Expert Parisian guides & bespoke concierge', tab: 'About us', icon: MapPin },
    { title: 'Contact', desc: 'Speak directly with our Paris travel designers', tab: 'Contact', icon: ShieldCheck },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        id="menu-drawer"
        className="w-full max-w-md bg-neutral-950 border-l border-white/15 h-full p-8 flex flex-col justify-between overflow-y-auto text-white"
      >
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <span className="text-xl font-bold tracking-tight uppercase">PARIS</span>
            <button
              id="btn-close-menu"
              onClick={onClose}
              className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Links list */}
          <div className="mt-8 space-y-3">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.title}
                  onClick={() => {
                    if (link.tab === 'Contact' || link.tab === 'Tours') {
                      onOpenContact();
                    } else {
                      onSelectTab(link.tab);
                    }
                    onClose();
                  }}
                  className="w-full text-left p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 transition flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white group-hover:bg-[#0066FF] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-base font-medium text-white group-hover:text-white">
                        {link.title}
                      </div>
                      <div className="text-xs text-white/60">
                        {link.desc}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="pt-6 border-t border-white/10 mt-8">
          <button
            onClick={() => {
              onClose();
              onOpenContact();
            }}
            className="w-full bg-white text-black font-medium py-3.5 rounded-full flex items-center justify-center gap-2 hover:bg-neutral-200 transition cursor-pointer shadow-lg"
          >
            <span>Explore tours</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <p className="text-center text-xs text-white/50 mt-4">
            PARIS Experiences & Bespoke Curations
          </p>
        </div>
      </div>
    </div>
  );
};

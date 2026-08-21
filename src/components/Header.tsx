import React from 'react';

export interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onOpenMenu: () => void;
  onOpenContact: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onTabChange,
  onOpenMenu,
  onOpenContact,
}) => {
  const navItems = ['Home', 'Experiences', 'Tours', 'About us', 'Contact'];

  return (
    <header
      id="paris-header"
      className="relative w-full px-6 sm:px-10 lg:px-16 pt-5 sm:pt-6 pb-2 flex items-center justify-between z-20"
    >
      <div id="paris-logo" className="flex items-center z-10">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onTabChange('Home');
          }}
          className="text-white text-xl sm:text-2xl font-bold tracking-tight uppercase transition-opacity hover:opacity-90 select-none"
        >
          PARIS
        </a>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center justify-center pointer-events-auto z-10">
        <nav
          id="paris-nav"
          className="flex items-center bg-white/[0.08] backdrop-blur-xl border border-white/20 rounded-full p-1 shadow-lg"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item;
            return (
              <button
                key={item}
                id={`nav-item-${item.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => {
                  if (item === 'Contact' || item === 'Tours') {
                    onOpenContact();
                    onTabChange(item);
                  } else {
                    onTabChange(item);
                  }
                }}
                className={`px-5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-white text-black shadow-sm'
                    : 'text-white hover:bg-white/10 hover:text-white'
                }`}
              >
                {item}
              </button>
            );
          })}
        </nav>
      </div>

      <div id="paris-right-actions" className="flex items-center z-10">
        <button
          id="btn-open-menu"
          onClick={onOpenMenu}
          className="bg-white/[0.08] hover:bg-white/[0.15] active:scale-95 backdrop-blur-xl border border-white/20 text-white text-sm font-medium px-5 py-1.5 sm:py-2 rounded-full transition-all duration-150 cursor-pointer shadow-sm"
        >
          Open menu
        </button>
      </div>
    </header>
  );
};

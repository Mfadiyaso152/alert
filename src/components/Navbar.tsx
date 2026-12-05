import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Language } from '../types/alert';
import { UI_COPY } from '../data/content';
import { AlertLogo } from './AlertLogo';

interface NavbarProps {
  lang: Language;
  onToggleLanguage: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLanguage }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#home', label: UI_COPY.nav.home[lang] },
    { href: '#about', label: UI_COPY.nav.about[lang] },
    { href: '#guide', label: UI_COPY.nav.guide[lang] },
    { href: '#get-involved', label: UI_COPY.nav.getInvolved[lang] },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#DCE3EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          aria-label="ALERT"
          className="inline-flex items-center py-2 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A3B58] rounded-sm"
        >
          <AlertLogo height={26} />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#334657] hover:text-[#0A3B58] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#D97706] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A3B58]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher & Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-md border border-[#DCE3EA] bg-[#F8FAFC] hover:bg-[#EFF3F7] hover:border-[#0A3B58]/40 text-xs sm:text-sm font-semibold text-[#0A3B58] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A3B58]"
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            <Globe className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
            <span>{UI_COPY.nav.switchLabel[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#DCE3EA] text-[#0A3B58] hover:bg-[#EFF3F7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A3B58]"
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? UI_COPY.nav.menuClose[lang] : UI_COPY.nav.menuOpen[lang]
            }
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile Navigation'}
          className="lg:hidden bg-white border-b border-[#DCE3EA] px-4 py-4 space-y-1"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="flex items-center min-h-[44px] px-3 rounded-md text-base font-medium text-[#0F1D29] hover:bg-[#EFF3F7] hover:text-[#0A3B58] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

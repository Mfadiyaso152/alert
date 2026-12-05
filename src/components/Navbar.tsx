import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Language, SectionId } from '../types/alert';
import { UI_COPY } from '../data/content';
import { AlertLogo } from './AlertLogo';

interface NavbarProps {
  lang: Language;
  activeSection: SectionId;
  onToggleLanguage: () => void;
  onNavigate: (id: SectionId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  activeSection,
  onToggleLanguage,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const navItems: { id: SectionId; href: string; label: string }[] = [
    { id: 'home', href: '#home', label: UI_COPY.nav.home[lang] },
    { id: 'about', href: '#about', label: UI_COPY.nav.about[lang] },
    { id: 'guide', href: '#guide', label: UI_COPY.nav.guide[lang] },
    { id: 'get-involved', href: '#get-involved', label: UI_COPY.nav.getInvolved[lang] },
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: SectionId
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#DCE3EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="ALERT"
          className="inline-flex items-center py-2 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A3B58] rounded-sm"
        >
          <AlertLogo height={26} />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links with Sliding Active Indicator */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A3B58] ${
                  isActive
                    ? 'text-[#0A3B58] font-semibold'
                    : 'text-[#334657] hover:text-[#0A3B58]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D97706] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher & Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-md border border-[#DCE3EA] bg-[#F8FAFC] hover:bg-[#EFF3F7] hover:border-[#0A3B58]/40 text-xs sm:text-sm font-semibold text-[#0A3B58] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A3B58]"
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            <Globe className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
            <span>{UI_COPY.nav.switchLabel[lang]}</span>
          </motion.button>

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

      {/* Scroll Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        className={`h-[2px] bg-[#0A3B58] ${
          lang === 'ar' ? 'origin-right' : 'origin-left'
        }`}
        style={{ scaleX: smoothProgress }}
      />

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            key="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile Navigation'}
            className="lg:hidden bg-white border-b border-[#DCE3EA] px-4 py-4 space-y-1"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`flex items-center justify-between min-h-[44px] px-3 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E9F0F5] text-[#0A3B58] font-semibold'
                      : 'text-[#0F1D29] hover:bg-[#EFF3F7] hover:text-[#0A3B58]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-4 rounded-full bg-[#D97706]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

import React from 'react';
import { Language, SectionId } from '../types/alert';
import { UI_COPY } from '../data/content';
import { AlertLogo } from './AlertLogo';

interface FooterProps {
  lang: Language;
  onToggleLanguage: () => void;
  onNavigate: (id: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onToggleLanguage,
  onNavigate,
}) => {
  const navItems: { id: SectionId; href: string; label: string }[] = [
    { id: 'home', href: '#home', label: UI_COPY.nav.home[lang] },
    { id: 'about', href: '#about', label: UI_COPY.nav.about[lang] },
    { id: 'guide', href: '#guide', label: UI_COPY.nav.guide[lang] },
    { id: 'get-involved', href: '#get-involved', label: UI_COPY.nav.getInvolved[lang] },
  ];

  return (
    <footer className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#DCE3EA]">
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="ALERT"
              className="inline-block"
            >
              <AlertLogo height={26} />
            </a>
            <p className="mt-4 text-sm sm:text-base font-bold text-[#0A3B58]">
              {lang === 'ar'
                ? UI_COPY.footer.taglineAr
                : UI_COPY.footer.taglineEn}
            </p>
            <p
              dir={lang === 'ar' ? 'ltr' : 'rtl'}
              className="mt-0.5 text-xs font-semibold text-[#D97706]"
            >
              {lang === 'ar'
                ? UI_COPY.footer.taglineEn
                : UI_COPY.footer.taglineAr}
            </p>
            <p className="mt-4 text-sm text-[#4B5E6F] leading-relaxed max-w-md">
              {UI_COPY.footer.description[lang]}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold text-[#0A3B58] mb-4">
              {UI_COPY.footer.linksHeading[lang]}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#4B5E6F]">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="hover:text-[#0A3B58] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold text-[#0A3B58] mb-4">
              {UI_COPY.footer.noteHeading[lang]}
            </h3>
            <p className="text-sm text-[#4B5E6F] leading-relaxed">
              {UI_COPY.footer.noteBody[lang]}
            </p>
            <button
              type="button"
              onClick={onToggleLanguage}
              className="mt-5 inline-flex items-center px-3.5 py-2 min-h-[40px] rounded-md border border-[#DCE3EA] bg-[#F8FAFC] hover:bg-[#EFF3F7] text-xs font-semibold text-[#0A3B58] transition-colors cursor-pointer"
            >
              {UI_COPY.nav.switchLabel[lang]}
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4B5E6F]">
          <p>{UI_COPY.footer.copyright[lang]}</p>
          <p className="font-semibold text-[#0A3B58]">
            {lang === 'ar' ? UI_COPY.footer.taglineAr : UI_COPY.footer.taglineEn}
          </p>
        </div>
      </div>
    </footer>
  );
};

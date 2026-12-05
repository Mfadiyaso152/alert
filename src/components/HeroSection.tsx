import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, SectionId } from '../types/alert';
import { UI_COPY } from '../data/content';
import { AlertLogo } from './AlertLogo';

interface HeroSectionProps {
  lang: Language;
  onNavigate: (id: SectionId) => void;
}

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onNavigate }) => {
  const isRtl = lang === 'ar';
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="home"
      className="relative bg-white border-b border-[#DCE3EA] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Primary Editorial Content Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: easeOutExpo }}
                className="text-xs sm:text-sm font-semibold text-[#D97706] tracking-wide mb-4"
              >
                {UI_COPY.hero.kicker[lang]}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: easeOutExpo }}
                className="font-editorial text-[#0A3B58] font-semibold tracking-tight leading-[1.15] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)' }}
              >
                {UI_COPY.hero.headline[lang]}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: easeOutExpo }}
                className="mt-5 text-lg sm:text-xl text-[#334657] leading-relaxed max-w-xl"
              >
                {UI_COPY.hero.supporting[lang]}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18, ease: easeOutExpo }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <motion.a
                  href="#about"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] rounded-md bg-[#0A3B58] hover:bg-[#072A40] text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A3B58]"
                >
                  <span>{UI_COPY.hero.primaryCta[lang]}</span>
                  <DirectionalArrow className="w-4 h-4 shrink-0" aria-hidden="true" />
                </motion.a>

                <motion.a
                  href="#guide"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('guide');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] rounded-md border border-[#0A3B58] bg-white hover:bg-[#EFF3F7] text-[#0A3B58] text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A3B58]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                  <span>{UI_COPY.nav.guide[lang]}</span>
                </motion.a>
              </motion.div>
            </div>

            {/* Clean Unboxed Metadata Strip — Brand Meaning */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.24, ease: easeOutExpo }}
              className="mt-12 pt-6 border-t border-[#DCE3EA]"
            >
              <p className="text-xs font-semibold text-[#4B5E6F] mb-2">
                {UI_COPY.hero.pillarsLabel[lang]}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-semibold text-[#0A3B58]">
                {UI_COPY.hero.pillars.map((pillar, idx) => (
                  <React.Fragment key={pillar.en}>
                    <span>{pillar[lang]}</span>
                    {idx < UI_COPY.hero.pillars.length - 1 && (
                      <span className="text-[#D97706]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Focal Visual Column — Road Awareness Editorial Composition */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: easeOutExpo }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="flex-1 rounded-lg border border-[#DCE3EA] bg-[#F8FAFC] p-6 sm:p-8 flex flex-col justify-between">
              {/* Top Bar Inside Editorial Frame */}
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#DCE3EA]">
                <AlertLogo height={20} />
                <span className="text-xs font-semibold text-[#4B5E6F] tabular-nums">
                  {lang === 'ar' ? 'اليقظة والمسؤولية' : 'Awareness & Focus'}
                </span>
              </div>

              {/* Architectural Roadway & Attention Geometry Visual */}
              <div className="my-6 relative rounded-md bg-white border border-[#DCE3EA] overflow-hidden">
                <svg
                  viewBox="0 0 640 340"
                  role="img"
                  aria-label={UI_COPY.hero.visualCaption[lang]}
                  className="w-full h-auto block"
                >
                  {/* Clean Daylight Architectural Background */}
                  <rect width="640" height="340" fill="#F8FAFC" />

                  {/* Horizon & Subtle Grid Lines */}
                  <line x1="0" y1="145" x2="640" y2="145" stroke="#DCE3EA" strokeWidth="1" />
                  <line x1="320" y1="0" x2="320" y2="340" stroke="#EFF3F7" strokeWidth="1" strokeDasharray="4 4" />

                  {/* Active Field-of-Vision Awareness Cone */}
                  <motion.polygon
                    points="320,285 110,145 530,145"
                    fill="#0A3B58"
                    animate={{ fillOpacity: [0.05, 0.09, 0.05] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.polygon
                    points="320,285 205,145 435,145"
                    fill="#D97706"
                    animate={{ fillOpacity: [0.07, 0.13, 0.07] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  {/* Perspective Roadway */}
                  <polygon
                    points="245,145 395,145 565,340 75,340"
                    fill="#0A3B58"
                  />
                  {/* Road Shoulder Markings */}
                  <line x1="255" y1="145" x2="96" y2="340" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.85" />
                  <line x1="385" y1="145" x2="544" y2="340" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.85" />

                  {/* Animated Center Lane Motion */}
                  <motion.line
                    x1="320"
                    y1="152"
                    x2="320"
                    y2="280"
                    stroke="#FFFFFF"
                    strokeWidth="4"
                    strokeOpacity="0.92"
                    strokeDasharray="18 16"
                    animate={{ strokeDashoffset: [0, -34] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                  />

                  {/* Pedestrian Crosswalk Stripes in Mid-ground */}
                  <g fill="#FFFFFF" fillOpacity="0.92">
                    <rect x="232" y="182" width="18" height="7" rx="1" />
                    <rect x="262" y="182" width="18" height="7" rx="1" />
                    <rect x="292" y="182" width="18" height="7" rx="1" />
                    <rect x="330" y="182" width="18" height="7" rx="1" />
                    <rect x="360" y="182" width="18" height="7" rx="1" />
                    <rect x="390" y="182" width="18" height="7" rx="1" />
                  </g>

                  {/* Safe Braking Distance Arc */}
                  <path
                    d="M 218 248 Q 320 222 422 248"
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                  />

                  {/* Amber Focus Beacon */}
                  <motion.circle
                    cx="320"
                    cy="292"
                    r="22"
                    fill="#D97706"
                    animate={{ scale: [1, 1.18, 1], fillOpacity: [0.24, 0.1, 0.24] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <circle cx="320" cy="292" r="11" fill="#D97706" stroke="#FFFFFF" strokeWidth="3" />

                  {/* Upper Architectural Signal Semicircle */}
                  <circle cx="320" cy="86" r="46" fill="#FFFFFF" stroke="#0A3B58" strokeWidth="2" />
                  <motion.circle
                    cx="320"
                    cy="86"
                    r="32"
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    style={{ originX: '320px', originY: '86px' }}
                  />
                  <path
                    d="M 294 86 C 304 71, 336 71, 346 86 C 336 101, 304 101, 294 86 Z"
                    fill="none"
                    stroke="#0A3B58"
                    strokeWidth="2.5"
                  />
                  <circle cx="320" cy="86" r="7" fill="#0A3B58" />
                  <circle cx="322" cy="84" r="2" fill="#FFFFFF" />
                </svg>
              </div>

              {/* Central Bilingual Callout */}
              <div className="pt-4 border-t border-[#DCE3EA] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="text-base sm:text-lg font-bold text-[#0A3B58]">
                  {lang === 'ar'
                    ? UI_COPY.hero.centralMessageAr
                    : UI_COPY.hero.centralMessageEn}
                </p>
                <p
                  dir={lang === 'ar' ? 'ltr' : 'rtl'}
                  className="text-xs sm:text-sm font-semibold text-[#4B5E6F]"
                >
                  {lang === 'ar'
                    ? UI_COPY.hero.centralMessageEn
                    : UI_COPY.hero.centralMessageAr}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

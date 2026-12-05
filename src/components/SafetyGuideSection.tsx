import React, { useState } from 'react';
import { Car, Footprints, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language } from '../types/alert';
import { SAFETY_GUIDE_GROUPS, UI_COPY } from '../data/content';

interface SafetyGuideSectionProps {
  lang: Language;
}

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SafetyGuideSection: React.FC<SafetyGuideSectionProps> = ({ lang }) => {
  const [activeGroup, setActiveGroup] = useState<'drivers' | 'passengers' | 'pedestrians'>(
    'drivers'
  );

  const currentGroup =
    SAFETY_GUIDE_GROUPS.find((g) => g.id === activeGroup) ?? SAFETY_GUIDE_GROUPS[0];

  const getIcon = (id: 'drivers' | 'passengers' | 'pedestrians') => {
    switch (id) {
      case 'drivers':
        return <Car className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'passengers':
        return <Users className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'pedestrians':
        return <Footprints className="w-4 h-4 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <section id="guide" className="bg-white py-16 sm:py-24 border-b border-[#DCE3EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Audience Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: easeOutExpo }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DCE3EA]"
        >
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#D97706] mb-3">
              {UI_COPY.guide.kicker[lang]}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0A3B58] leading-snug text-balance">
              {UI_COPY.guide.heading[lang]}
            </h2>
            <p className="mt-3 text-base text-[#4B5E6F] leading-relaxed">
              {UI_COPY.guide.subtitle[lang]}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={UI_COPY.guide.kicker[lang]}
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-lg bg-[#EFF3F7] border border-[#DCE3EA] self-start lg:self-end"
          >
            {SAFETY_GUIDE_GROUPS.map((group) => {
              const isSelected = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveGroup(group.id)}
                  className={`relative inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A3B58] ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#334657] hover:text-[#0A3B58]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="guide-active-tab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-[#0A3B58]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    {getIcon(group.id)}
                    <span>{group.label[lang]}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Animated Audience Guide Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentGroup.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: easeOutExpo }}
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          >
            <div className="lg:col-span-4 rounded-lg border border-[#DCE3EA] bg-[#F8FAFC] p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#D97706] mb-3">
                {getIcon(currentGroup.id)}
                <span>{currentGroup.label[lang]}</span>
              </div>
              <p className="text-base sm:text-lg font-semibold text-[#0A3B58] leading-relaxed">
                {currentGroup.summary[lang]}
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {currentGroup.rules.map((rule, idx) => (
                <motion.div
                  key={rule.number}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: idx * 0.04,
                    ease: easeOutExpo,
                  }}
                  whileHover={{ y: -3 }}
                  className="rounded-lg border border-[#DCE3EA] bg-white p-6 transition-colors hover:border-[#0A3B58]/40"
                >
                  <span className="text-sm font-bold text-[#D97706] tabular-nums">
                    {rule.number}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#0A3B58]">
                    {rule.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-[#4B5E6F] leading-relaxed">
                    {rule.detail[lang]}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

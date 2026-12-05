import React from 'react';
import { motion } from 'motion/react';
import { Language } from '../types/alert';
import { UI_COPY } from '../data/content';

interface AboutSectionProps {
  lang: Language;
}

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  return (
    <section id="about" className="bg-[#F8FAFC] py-16 sm:py-24 border-b border-[#DCE3EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Purpose, Vision & Mission Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: easeOutExpo }}
            className="lg:col-span-5"
          >
            <p className="text-xs sm:text-sm font-semibold text-[#D97706] mb-3">
              {UI_COPY.about.kicker[lang]}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0A3B58] leading-snug text-balance">
              {UI_COPY.about.heading[lang]}
            </h2>

            <p className="mt-5 text-base text-[#334657] leading-relaxed max-w-prose">
              {UI_COPY.about.intro[lang]}
            </p>

            {/* Vision & Mission Separated by Clean Hairlines */}
            <div className="mt-10 border-t border-[#DCE3EA] divide-y divide-[#DCE3EA]">
              <div className="py-6">
                <h3 className="text-base font-bold text-[#0A3B58] mb-2">
                  {UI_COPY.about.visionTitle[lang]}
                </h3>
                <p className="text-sm sm:text-base text-[#334657] leading-relaxed">
                  {UI_COPY.about.visionBody[lang]}
                </p>
              </div>

              <div className="py-6">
                <h3 className="text-base font-bold text-[#0A3B58] mb-2">
                  {UI_COPY.about.missionTitle[lang]}
                </h3>
                <p className="text-sm sm:text-base text-[#334657] leading-relaxed">
                  {UI_COPY.about.missionBody[lang]}
                </p>
              </div>
            </div>

            {/* Independence Note (No Government Affiliation) */}
            <div className="mt-4 rounded-md bg-[#EFF3F7] border border-[#DCE3EA] p-4">
              <p className="text-xs sm:text-sm text-[#334657] leading-relaxed">
                {UI_COPY.about.independenceNote[lang]}
              </p>
            </div>
          </motion.div>

          {/* 5 Core Goals Numbered Editorial List */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: easeOutExpo }}
            className="lg:col-span-7 bg-white rounded-lg border border-[#DCE3EA] p-6 sm:p-10"
          >
            <h3 className="text-lg sm:text-xl font-bold text-[#0A3B58] pb-5 border-b border-[#DCE3EA]">
              {UI_COPY.about.goalsHeading[lang]}
            </h3>

            <ol className="divide-y divide-[#DCE3EA]">
              {UI_COPY.about.goals.map((goal, idx) => (
                <motion.li
                  key={goal.number}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: easeOutExpo,
                  }}
                  className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6"
                >
                  <span className="text-sm font-bold text-[#D97706] tabular-nums shrink-0">
                    {goal.number}
                  </span>
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-[#0F1D29]">
                      {goal.title[lang]}
                    </h4>
                    <p className="mt-1.5 text-sm sm:text-base text-[#4B5E6F] leading-relaxed">
                      {goal.description[lang]}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

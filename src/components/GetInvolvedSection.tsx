import React, { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from '../types/alert';
import { SHARE_MESSAGES, UI_COPY } from '../data/content';

interface GetInvolvedSectionProps {
  lang: Language;
}

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const GetInvolvedSection: React.FC<GetInvolvedSectionProps> = ({ lang }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyShare = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are denied
    }
  };

  const handleNativeShare = async (text: string) => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'ALERT',
          text,
        });
        return;
      } catch {
        // User canceled or unsupported
      }
    }
    await handleCopyShare('fallback-share', text);
  };

  return (
    <section
      id="get-involved"
      className="bg-[#F8FAFC] py-16 sm:py-24 border-b border-[#DCE3EA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: easeOutExpo }}
          className="max-w-2xl"
        >
          <p className="text-xs sm:text-sm font-semibold text-[#D97706] mb-3">
            {UI_COPY.getInvolved.kicker[lang]}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0A3B58] leading-snug text-balance">
            {UI_COPY.getInvolved.heading[lang]}
          </h2>
          <p className="mt-3 text-base text-[#4B5E6F] leading-relaxed">
            {UI_COPY.getInvolved.subtitle[lang]}
          </p>
        </motion.div>

        {/* Share Awareness Messages */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.06, ease: easeOutExpo }}
          className="rounded-lg border border-[#DCE3EA] bg-white p-6 sm:p-8"
        >
          <div className="pb-6 border-b border-[#DCE3EA]">
            <h3 className="text-xl sm:text-2xl font-bold text-[#0A3B58]">
              {UI_COPY.getInvolved.shareTitle[lang]}
            </h3>
            <p className="mt-1.5 text-sm text-[#4B5E6F]">
              {UI_COPY.getInvolved.shareSubtitle[lang]}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {SHARE_MESSAGES.map((item, idx) => {
              const isCopied = copiedId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.06,
                    ease: easeOutExpo,
                  }}
                  whileHover={{ y: -3 }}
                  className="flex flex-col justify-between rounded-md border border-[#DCE3EA] bg-[#F8FAFC] p-5 transition-colors hover:border-[#0A3B58]/40"
                >
                  <div>
                    <p className="text-xs font-bold text-[#D97706] mb-2">
                      {item.context[lang]}
                    </p>
                    <p className="text-sm text-[#0F1D29] leading-relaxed">
                      {item.text[lang]}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#DCE3EA] flex items-center gap-2">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleCopyShare(item.id, item.text[lang])}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] rounded bg-white border border-[#DCE3EA] hover:border-[#0A3B58] text-xs font-semibold text-[#0A3B58] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                          <span className="text-[#15803D]">
                            {UI_COPY.getInvolved.copiedBtn[lang]}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{UI_COPY.getInvolved.copyBtn[lang]}</span>
                        </>
                      )}
                    </motion.button>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleNativeShare(item.text[lang])}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded bg-[#0A3B58] hover:bg-[#072A40] text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{UI_COPY.getInvolved.shareBtn[lang]}</span>
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

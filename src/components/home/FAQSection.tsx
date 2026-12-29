import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCMS } from '../../context/CMSContext';
import { EditorialReveal, SectionLabel, LUXURY_EASE } from '../common/MotionPrimitives';
import { Plus, Minus, ArrowRight } from 'lucide-react';

interface FAQSectionProps {
  onNavigate?: (path: string) => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onNavigate }) => {
  const { faqs } = useCMS();
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);
  const visible = faqs.slice(0, 6);

  return (
    <section className="py-24 lg:py-28 bg-[#EFECE3]/55 text-[#081C2C] border-t border-[#081C2C]/8">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <EditorialReveal className="lg:col-span-4 space-y-5">
            <SectionLabel>Common Questions</SectionLabel>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.12] font-normal">
              Answers before <span className="italic text-[#007F80]">your visit.</span>
            </h2>
            <p className="text-[15px] leading-relaxed text-[#4A5A67]">
              Practical information about preparing for consultations, endoscopy procedures, and
              liver evaluations at Livasa Hospital.
            </p>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('/faqs')}
                className="inline-flex items-center gap-2 text-[14px] font-bold text-[#007F80] hover:text-[#081C2C] transition-colors group"
              >
                View all FAQs
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            )}
          </EditorialReveal>

          <div className="lg:col-span-8 border-t border-[#081C2C]/12">
            {visible.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="border-b border-[#081C2C]/12">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left group"
                  >
                    <span className="font-heading font-bold text-[16px] sm:text-[17px] text-[#081C2C] group-hover:text-[#007F80] transition-colors leading-snug">
                      {faq.question}
                    </span>
                    <span className="w-8 h-8 rounded-full border border-[#081C2C]/15 flex items-center justify-center text-[#007F80] shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-[14.5px] leading-[1.72] text-[#4A5A67] max-w-[65ch]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

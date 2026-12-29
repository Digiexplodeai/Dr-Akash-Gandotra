import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCMS } from '../../context/CMSContext';
import { resolveConditionVisual } from '../../assets/media';
import { SectionLabel, LUXURY_EASE } from '../common/MotionPrimitives';
import { RevealText, InteractiveCard, ScrollReveal } from '../common/MotionEngine';
import { ArrowRight, X, Calendar, AlertCircle } from 'lucide-react';
import { ConditionItem } from '../../types';

interface ConditionsGridProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES = ['All', 'Liver', 'Digestive', 'Pancreaticobiliary'] as const;

export const ConditionsGrid: React.FC<ConditionsGridProps> = ({ onNavigate }) => {
  const { conditions } = useCMS();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeCondition, setActiveCondition] = useState<ConditionItem | null>(null);

  const filteredConditions = useMemo(() => {
    if (selectedCategory === 'All') return conditions.slice(0, 6);
    return conditions.filter(
      (c) =>
        c.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        (selectedCategory === 'Digestive' &&
          ['stomach', 'esophageal', 'intestinal', 'gastric', 'bowel'].some((k) =>
            c.category.toLowerCase().includes(k)
          )) ||
        (selectedCategory === 'Pancreaticobiliary' &&
          ['pancreas', 'gallbladder', 'biliary'].some((k) =>
            c.category.toLowerCase().includes(k)
          ))
    );
  }, [conditions, selectedCategory]);

  const getBentoSpan = (idx: number, total: number) => {
    if (total >= 5 && idx === 0) return 'md:col-span-2 md:row-span-2 min-h-[380px]';
    if (total >= 5 && idx === 3) return 'md:col-span-2 min-h-[250px]';
    return 'min-h-[250px]';
  };

  return (
    <section className="py-20 lg:py-28 bg-[#EFECE3]/60 text-[#081C2C] relative">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header & Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <SectionLabel index="02">Conditions Explorer</SectionLabel>
            <RevealText as="h2" className="font-serif text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.1] mt-4 font-normal text-[#081C2C]">
              Focused expertise across{' '}
              <span className="italic text-[#007F80]">liver &amp; digestive care.</span>
            </RevealText>
            <ScrollReveal delay={0.1}>
              <p className="text-[15.5px] text-[#4A5A67] mt-4 leading-relaxed max-w-[56ch]">
                Explore common and complex conditions treated in OPD — select any card for a
                patient-friendly overview of symptoms and evaluation.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.12}>
            <div
              className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#081C2C]/12"
              role="tablist"
              aria-label="Condition categories"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative pb-2.5 text-[13.5px] font-semibold transition-colors whitespace-nowrap ${
                      active ? 'text-[#081C2C]' : 'text-[#4A5A67] hover:text-[#081C2C]'
                    }`}
                  >
                    {category}
                    {active && (
                      <motion.span
                        layoutId="conditions-category-underline"
                        transition={{ duration: 0.34, ease: LUXURY_EASE }}
                        className="absolute inset-x-0 -bottom-px h-[2px] bg-[#C6A674]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Dynamic Bento Grid with distinct visuals & cursor-responsive tilt */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 auto-rows-[minmax(250px,auto)]"
        >
          <AnimatePresence mode="popLayout">
            {filteredConditions.map((condition, idx) => {
              const visualSrc = resolveConditionVisual(condition.title, condition.category, idx);
              const isHeroTile = filteredConditions.length >= 5 && idx === 0;
              const isWideTile = filteredConditions.length >= 5 && idx === 3;
              const useDarkVisualCard = isHeroTile || isWideTile || idx % 3 === 2;

              return (
                <motion.div
                  key={condition.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.38, delay: Math.min(idx * 0.04, 0.18), ease: LUXURY_EASE }}
                  className={getBentoSpan(idx, filteredConditions.length)}
                >
                  <InteractiveCard
                    onClick={() => setActiveCondition(condition)}
                    ariaLabel={`Learn about ${condition.title}`}
                    className={`group h-full w-full rounded-[26px] overflow-hidden border flex flex-col justify-between p-7 transition-all duration-300 ${
                      useDarkVisualCard
                        ? 'bg-[#081C2C] text-[#F7F5EF] border-[#C6A674]/22 hover:border-[#C6A674]/48 hover:shadow-[0_30px_64px_-24px_rgba(8,28,44,0.58)]'
                        : 'bg-[#FBF9F4] text-[#081C2C] border-[#081C2C]/8 hover:bg-white hover:border-[#007F80]/36 hover:shadow-[0_24px_50px_-24px_rgba(8,28,44,0.18)]'
                    }`}
                  >
                    {/* Subtle editorial photography background on featured/dark bento tiles */}
                    {useDarkVisualCard && (
                      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                        <img
                          src={visualSrc}
                          alt=""
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover opacity-[0.42] transition-transform duration-300 ease-out group-hover:scale-[1.05]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#04121D] via-[#081C2C]/76 to-[#081C2C]/34 transition-opacity duration-300 group-hover:opacity-90" />
                      </div>
                    )}

                    {/* Top Meta */}
                    <div className="relative z-20 flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-[0.2em] ${
                          useDarkVisualCard ? 'text-[#C6A674]' : 'text-[#007F80]'
                        }`}
                      >
                        {condition.category}
                      </span>
                      <span
                        className={`text-[11px] font-semibold tabular-nums ${
                          useDarkVisualCard ? 'text-[#B9E5DF]/70' : 'text-[#081C2C]/38'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="relative z-20 mt-auto pt-12">
                      <h3
                        className={`font-serif font-normal leading-[1.18] ${
                          isHeroTile ? 'text-[28px] sm:text-[34px]' : 'text-[22px]'
                        } ${useDarkVisualCard ? 'text-[#F7F5EF]' : 'text-[#081C2C]'}`}
                      >
                        {condition.title}
                      </h3>
                      <p
                        className={`text-[13.5px] leading-relaxed mt-2.5 line-clamp-2 ${
                          useDarkVisualCard ? 'text-[#F7F5EF]/78' : 'text-[#4A5A67]'
                        }`}
                      >
                        {condition.shortDesc}
                      </p>

                      <div
                        className={`mt-5 pt-3.5 border-t flex items-center justify-between text-[12.5px] font-semibold transition-colors duration-300 ${
                          useDarkVisualCard
                            ? 'border-[#F7F5EF]/14 text-[#B9E5DF] group-hover:text-[#C6A674]'
                            : 'border-[#081C2C]/8 text-[#081C2C] group-hover:text-[#007F80]'
                        }`}
                      >
                        <span>Explore overview</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </div>
                    </div>
                  </InteractiveCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <ScrollReveal delay={0.12} className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#081C2C]/10 pt-7">
          <p className="text-[14px] text-[#4A5A67]">
            Looking for a specific gastrointestinal, liver, or pancreatic symptom?
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/conditions')}
            className="inline-flex items-center gap-2 text-[14px] font-bold text-[#081C2C] hover:text-[#007F80] transition-colors group self-start sm:self-auto"
          >
            View complete conditions index
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </ScrollReveal>
      </div>

      {/* Condition Detail Modal */}
      <AnimatePresence>
        {activeCondition && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCondition(null)}
            className="fixed inset-0 z-[85] bg-[#04121D]/72 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[28px] bg-[#F7F5EF] text-[#081C2C] shadow-2xl border border-[#081C2C]/10"
            >
              <div className="sticky top-0 bg-[#F7F5EF]/95 backdrop-blur-md px-7 py-5 border-b border-[#081C2C]/10 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#007F80]">
                    {activeCondition.category}
                  </p>
                  <h3 className="font-serif text-[26px] leading-tight text-[#081C2C] mt-1">
                    {activeCondition.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCondition(null)}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#081C2C]/10 transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-7 space-y-6">
                <p className="text-[15.5px] leading-relaxed text-[#4A5A67]">
                  {activeCondition.fullDesc || activeCondition.shortDesc}
                </p>

                {activeCondition.symptoms && activeCondition.symptoms.length > 0 && (
                  <div>
                    <h4 className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#C6A674] mb-3">
                      Common Symptoms
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[14px] text-[#081C2C]/85">
                      {activeCondition.symptoms.map((sym, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#007F80] mt-2 shrink-0" />
                          <span>{sym}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeCondition.evaluationApproach && activeCondition.evaluationApproach.length > 0 && (
                  <div className="rounded-2xl bg-[#EFECE3] p-5 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-[#007F80] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[12px] font-bold uppercase tracking-wider text-[#081C2C]">
                        Clinical Evaluation Approach
                      </p>
                      <ul className="text-[13.5px] text-[#4A5A67] mt-1.5 space-y-1 leading-relaxed">
                        {activeCondition.evaluationApproach.map((step, i) => (
                          <li key={i}>• {step}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCondition(null);
                      onNavigate('/appointment');
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#081C2C] hover:bg-[#007F80] text-[#F7F5EF] px-6 py-3.5 text-[14px] font-semibold transition-colors"
                  >
                    <Calendar className="w-4 h-4 text-[#C6A674]" />
                    Book Consultation
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCondition(null);
                      onNavigate('/conditions');
                    }}
                    className="link-underline text-[13.5px] font-semibold text-[#007F80] hover:text-[#081C2C] px-2"
                  >
                    Browse all conditions
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

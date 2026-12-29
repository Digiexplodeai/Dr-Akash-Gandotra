import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCMS } from '../context/CMSContext';
import { ConditionItem } from '../types';
import { SectionLabel, LUXURY_EASE } from '../components/common/MotionPrimitives';
import {
  AnimatedGradient,
  MaskedTextReveal,
  SharedLayoutTabs,
  CinematicReveal,
} from '../components/common/LuxuryMotion';
import { Search, ArrowRight, X, Calendar } from 'lucide-react';

interface ConditionsProps {
  onNavigate: (path: string) => void;
}

const CATEGORY_TABS = [
  { id: 'All', label: 'All Conditions' },
  { id: 'Liver', label: 'Liver' },
  { id: 'Digestive', label: 'Digestive' },
  { id: 'Biliary', label: 'Biliary' },
  { id: 'Pancreas', label: 'Pancreas' },
];

export const Conditions: React.FC<ConditionsProps> = ({ onNavigate }) => {
  const { conditions } = useCMS();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCondition, setSelectedCondition] = useState<ConditionItem | null>(null);

  const filtered = conditions.filter((c) => {
    const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.fullDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="pt-20 pb-20 bg-[#F7F8F5] text-[#071D25] min-h-screen">
      <section className="bg-[#071D25] text-[#F7F8F5] py-16 sm:py-20 relative overflow-hidden grain-overlay">
        <AnimatedGradient tone="dark" showContours={false} />
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 relative z-10 space-y-4">
          <SectionLabel tone="dark">Clinical Directory</SectionLabel>
          <MaskedTextReveal
            as="h1"
            triggerOnScroll={false}
            className="font-heading text-[clamp(2.4rem,5vw,4.1rem)] leading-[1.05] font-bold tracking-[-0.028em]"
          >
            Conditions We <span className="italic text-[#C8AD7F]">Evaluate &amp; Treat</span>
          </MaskedTextReveal>
          <p className="text-[15.5px] sm:text-[17px] text-[#B7E9DC]/85 max-w-[58ch] leading-relaxed">
            Explore symptoms, diagnostic pathways, and evidence-based care approaches.
          </p>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 pt-10 space-y-9">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#071D25]/12 pb-6">
          <SharedLayoutTabs
            tabs={CATEGORY_TABS}
            activeId={selectedCategory}
            onChange={setSelectedCategory}
            layoutId="conditions-category-tab"
            tone="light"
            ariaLabel="Filter conditions by category"
            className="border-b-0"
          />

          <div className="flex items-center gap-3 border-b border-[#071D25]/24 focus-within:border-[#008F83] pb-2 w-full lg:w-80 transition-colors">
            <Search className="w-4 h-4 text-[#008F83] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search condition or symptom..."
              className="w-full bg-transparent text-[14px] text-[#071D25] placeholder-[#45585F]/70 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <CinematicReveal key={item.id} delay={0.04 * (idx % 6)} className="flex">
              <button
                type="button"
                onClick={() => setSelectedCondition(item)}
                className="editorial-spotlight w-full text-left bg-white border border-[#071D25]/10 hover:border-[#C8AD7F] p-7 transition-colors flex flex-col justify-between gap-6 group"
              >
                <div className="space-y-2.5">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#008F83]">
                    {item.category}
                  </p>
                  <h2 className="font-heading text-[25px] leading-[1.18] font-bold tracking-[-0.028em] text-[#071D25] group-hover:text-[#008F83] transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-[13.5px] text-[#45585F] leading-relaxed">{item.shortDesc}</p>
                </div>

                <div className="pt-4 border-t border-[#071D25]/10 flex items-center justify-between text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#071D25] group-hover:text-[#008F83] transition-colors">
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5 editorial-arrow" />
                </div>
              </button>
            </CinematicReveal>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selectedCondition && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071D25]/84 backdrop-blur-md"
            onClick={() => setSelectedCondition(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCondition.title}
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.24, ease: LUXURY_EASE }}
              className="w-full max-w-2xl bg-[#F7F8F5] text-[#071D25] border border-[#C8AD7F]/35 border-t-2 border-t-[#C8AD7F] p-6 sm:p-9 shadow-2xl space-y-6 max-h-[88vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#071D25]/12">
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#008F83]">
                    {selectedCondition.category} Health
                  </p>
                  <h3 className="font-heading text-[30px] font-bold tracking-[-0.028em] text-[#071D25] mt-1 leading-tight">
                    {selectedCondition.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCondition(null)}
                  aria-label="Close modal"
                  className="w-9 h-9 flex items-center justify-center hover:bg-[#071D25]/8 shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[15px] text-[#3B4C51] leading-relaxed">
                {selectedCondition.fullDesc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-5 bg-[#ECEFE9] space-y-2.5">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#A68A5C]">
                    Common Symptoms
                  </p>
                  <ul className="space-y-1.5 text-[13.5px] text-[#3B4C51]">
                    {selectedCondition.symptoms.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#C8AD7F] font-semibold">—</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 bg-[#ECEFE9] space-y-2.5">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#008F83]">
                    Diagnostic Approach
                  </p>
                  <ul className="space-y-1.5 text-[13.5px] text-[#3B4C51]">
                    {selectedCondition.evaluationApproach.map((a, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#008F83] font-semibold">—</span>
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[#071D25]/12 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-[12px] text-[#45585F]">
                  Educational reference · Clinical consultation required
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCondition(null);
                    onNavigate('/appointment');
                  }}
                  className="btn-slide-dark w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#071D25] text-[#F7F8F5] px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.14em]"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#C8AD7F]" />
                  <span>Book Consultation</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

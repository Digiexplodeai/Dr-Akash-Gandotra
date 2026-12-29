import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { SectionLabel } from '../components/common/MotionPrimitives';
import {
  AnimatedGradient,
  MaskedTextReveal,
  SharedLayoutTabs,
  AnimatedAccordion,
  MagneticButton,
} from '../components/common/LuxuryMotion';
import { Search, ArrowRight, Calendar } from 'lucide-react';

interface FAQsProps {
  onNavigate: (path: string) => void;
}

const CATEGORY_TABS = [
  { id: 'All', label: 'All Questions' },
  { id: 'Liver Care', label: 'Liver Care' },
  { id: 'General', label: 'General' },
  { id: 'Endoscopy & Procedures', label: 'Endoscopy' },
  { id: 'Appointments', label: 'Appointments' },
];

export const FAQs: React.FC<FAQsProps> = ({ onNavigate }) => {
  const { faqs } = useCMS();
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id || null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = faqs.filter((f) => {
    const matchesCat = selectedCategory === 'All' || f.category === selectedCategory;
    const matchesSearch =
      f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="pt-20 pb-20 bg-[#F7F8F5] text-[#071D25] min-h-screen">
      <section className="bg-[#071D25] text-[#F7F8F5] py-16 sm:py-20 relative overflow-hidden grain-overlay">
        <AnimatedGradient tone="dark" showContours={false} />
        <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10 space-y-4">
          <SectionLabel tone="dark">Patient Help Center</SectionLabel>
          <MaskedTextReveal
            as="h1"
            triggerOnScroll={false}
            className="font-heading text-[clamp(2.4rem,5vw,4rem)] leading-[1.06] font-bold tracking-[-0.028em]"
          >
            Frequently Asked <span className="italic text-[#C8AD7F]">Questions</span>
          </MaskedTextReveal>
          <p className="text-[15.5px] text-[#B7E9DC]/85 max-w-[58ch] leading-relaxed">
            Clear answers regarding OPD consultations, liver panels, endoscopy preparation, and
            follow-up care.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 sm:px-8 pt-10 space-y-8">
        <div className="space-y-5 border-b border-[#071D25]/12 pb-6">
          <div className="flex items-center gap-3 border-b border-[#071D25]/24 focus-within:border-[#008F83] pb-2.5 transition-colors">
            <Search className="w-4 h-4 text-[#008F83] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by symptom, test, or procedure..."
              className="w-full bg-transparent text-[14.5px] text-[#071D25] placeholder-[#45585F]/70 focus:outline-none"
            />
          </div>

          <SharedLayoutTabs
            tabs={CATEGORY_TABS}
            activeId={selectedCategory}
            onChange={setSelectedCategory}
            layoutId="faq-category-tab"
            tone="light"
            ariaLabel="FAQ categories"
            className="border-b-0"
          />
        </div>

        <div className="divide-y divide-[#071D25]/14 border-b border-[#071D25]/14">
          {filtered.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <AnimatedAccordion
                key={faq.id}
                isOpen={isOpen}
                onToggle={() => setOpenFaqId(isOpen ? null : faq.id)}
                tone="light"
                eyebrow={
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#008F83]">
                    {faq.category}
                  </span>
                }
                title={faq.question}
              >
                <p className="text-[15px] text-[#3B4C51] leading-[1.78] max-w-[68ch]">
                  {faq.answer}
                </p>
              </AnimatedAccordion>
            );
          })}
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[14px] text-[#45585F]">
            Still have a clinical question? Discuss it directly during consultation.
          </p>
          <MagneticButton
            onClick={() => onNavigate('/appointment')}
            className="btn-slide-dark inline-flex items-center gap-2 bg-[#071D25] text-[#F7F8F5] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] group"
          >
            <Calendar className="w-3.5 h-3.5 text-[#C8AD7F] group-hover:text-[#F7F8F5] transition-colors" />
            <span>Book Consultation</span>
            <ArrowRight className="w-3.5 h-3.5 editorial-arrow" />
          </MagneticButton>
        </div>
      </section>
    </div>
  );
};

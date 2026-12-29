import React from 'react';
import { EditorialReveal, SectionLabel } from '../common/MotionPrimitives';
import { ArrowRight } from 'lucide-react';

interface GastroenterologySectionProps {
  onNavigate: (path: string) => void;
}

const TOPICS = [
  {
    title: 'Acidity, Reflux & GERD',
    desc: 'Evaluation of persistent heartburn, regurgitation, chest discomfort, and nighttime reflux symptoms.',
  },
  {
    title: 'Gastritis & Ulcer Care',
    desc: 'Accurate assessment for upper abdominal pain, bloating, nausea, and H. pylori infection.',
  },
  {
    title: 'IBS & Functional Gut Disorders',
    desc: 'Measured, patient-centred strategies addressing gut sensitivity, bloating, and bowel irregularity.',
  },
  {
    title: 'Inflammatory Bowel Disease',
    desc: 'Structured diagnosis and long-term care pathways for ulcerative colitis and Crohn’s disease.',
  },
];

export const GastroenterologySection: React.FC<GastroenterologySectionProps> = ({ onNavigate }) => {
  return (
    <section className="py-24 lg:py-28 bg-[#EFECE3]/65 text-[#081C2C] border-y border-[#081C2C]/8">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <EditorialReveal className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <SectionLabel>Clinical Gastroenterology</SectionLabel>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] font-normal">
              Restoring comfort to{' '}
              <span className="italic text-[#007F80]">everyday digestion.</span>
            </h2>
            <p className="text-[15.5px] leading-[1.72] text-[#4A5A67] max-w-[46ch]">
              Digestive symptoms deserve thoughtful evaluation rather than guesswork. Consultations
              combine careful clinical history with targeted testing only when necessary.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/gastroenterology')}
              className="inline-flex items-center gap-2 rounded-full bg-[#081C2C] hover:bg-[#007F80] text-[#F7F5EF] px-7 py-3.5 text-[14px] font-semibold transition-colors group"
            >
              Explore Gastroenterology
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </EditorialReveal>

          <div className="lg:col-span-7 border-t border-[#081C2C]/12">
            {TOPICS.map((topic, idx) => (
              <EditorialReveal key={topic.title} delay={idx * 0.06}>
                <div className="py-7 border-b border-[#081C2C]/12 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline">
                  <span className="sm:col-span-2 text-[12px] font-bold tracking-[0.2em] text-[#C6A674] tabular-nums">
                    0{idx + 1}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-[22px] sm:text-[24px] text-[#081C2C] font-normal">
                      {topic.title}
                    </h3>
                    <p className="text-[14.5px] leading-relaxed text-[#4A5A67] mt-2 max-w-[54ch]">
                      {topic.desc}
                    </p>
                  </div>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

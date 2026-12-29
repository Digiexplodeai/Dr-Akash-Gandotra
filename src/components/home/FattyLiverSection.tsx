import React from 'react';
import { EditorialReveal, SectionLabel } from '../common/MotionPrimitives';
import { ArrowRight } from 'lucide-react';

interface FattyLiverSectionProps {
  onNavigate: (path: string) => void;
}

const PILLARS = [
  {
    num: '01',
    title: 'Metabolic Screening',
    desc: 'Reviewing liver enzymes, lipid profile, blood glucose, and body composition to uncover root contributors.',
  },
  {
    num: '02',
    title: 'Non-Invasive Staging',
    desc: 'Using ultrasound and elastography assessments when appropriate to evaluate liver stiffness comfortably.',
  },
  {
    num: '03',
    title: 'Nutrition & Lifestyle Guidance',
    desc: 'Practical, sustainable dietary and activity frameworks suited to everyday North Indian meals.',
  },
  {
    num: '04',
    title: 'Structured Follow-Up',
    desc: 'Periodic monitoring to track liver health progress and adjust medical support only where needed.',
  },
];

export const FattyLiverSection: React.FC<FattyLiverSectionProps> = ({ onNavigate }) => {
  return (
    <section className="py-24 lg:py-28 bg-[#F7F5EF] text-[#081C2C]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
          <EditorialReveal className="lg:col-span-7">
            <SectionLabel>Fatty Liver &amp; MASLD</SectionLabel>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] mt-4 font-normal">
              Understanding fatty liver{' '}
              <span className="italic text-[#007F80]">before it progresses.</span>
            </h2>
          </EditorialReveal>
          <EditorialReveal delay={0.1} className="lg:col-span-5">
            <p className="text-[15.5px] leading-[1.7] text-[#4A5A67]">
              Metabolic dysfunction–associated steatotic liver disease (MASLD) is among the most
              common reasons patients consult a hepatologist. Early lifestyle and medical guidance
              can meaningfully support liver health.
            </p>
          </EditorialReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((item, idx) => (
            <EditorialReveal key={item.num} delay={idx * 0.06}>
              <div className="h-full rounded-[24px] bg-white border border-[#081C2C]/8 p-7 flex flex-col justify-between gap-6 hover:border-[#007F80]/30 transition-colors">
                <span className="text-[12px] font-bold tracking-[0.2em] text-[#C6A674] tabular-nums">
                  {item.num}
                </span>
                <div>
                  <h3 className="font-heading font-bold text-[17px] text-[#081C2C]">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[#4A5A67] mt-2.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            </EditorialReveal>
          ))}
        </div>

        <EditorialReveal delay={0.18} className="mt-10 flex justify-end">
          <button
            type="button"
            onClick={() => onNavigate('/liver-health')}
            className="inline-flex items-center gap-2 text-[14px] font-bold text-[#007F80] hover:text-[#081C2C] transition-colors group"
          >
            Read the Fatty Liver &amp; Liver Health Hub
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </EditorialReveal>
      </div>
    </section>
  );
};

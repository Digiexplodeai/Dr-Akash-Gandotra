import React from 'react';
import { useCMS } from '../../context/CMSContext';
import { EditorialReveal, SectionLabel } from '../common/MotionPrimitives';
import { ArrowRight } from 'lucide-react';

interface TestimonialsSectionProps {
  onNavigate?: (path: string) => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onNavigate }) => {
  const { testimonials } = useCMS();
  const visible = testimonials.slice(0, 3);

  if (visible.length === 0) return null;

  return (
    <section className="py-24 lg:py-28 bg-[#F7F5EF] text-[#081C2C]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <EditorialReveal>
            <SectionLabel>Patient Experiences</SectionLabel>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.12] mt-4 font-normal">
              Reflections from <span className="italic text-[#007F80]">patients &amp; families.</span>
            </h2>
          </EditorialReveal>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('/testimonials')}
              className="inline-flex items-center gap-2 text-[14px] font-bold text-[#081C2C] hover:text-[#007F80] transition-colors group self-start sm:self-auto"
            >
              Read more
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visible.map((item, idx) => (
            <EditorialReveal key={item.id} delay={idx * 0.08}>
              <blockquote className="h-full rounded-[26px] bg-white border border-[#081C2C]/8 p-8 flex flex-col justify-between gap-8">
                <p className="font-serif italic text-[18px] leading-[1.6] text-[#081C2C]">
                  &ldquo;{item.review}&rdquo;
                </p>
                <footer className="border-t border-[#081C2C]/8 pt-4">
                  <p className="font-heading font-bold text-[14.5px] text-[#081C2C]">
                    {item.patientName}
                  </p>
                  <p className="text-[12px] text-[#007F80] font-medium mt-0.5">
                    {item.conditionCare} · {item.date}
                  </p>
                </footer>
              </blockquote>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { AtmosphericBackdrop } from '../common/AtmosphericBackdrop';
import { SectionLabel } from '../common/MotionPrimitives';
import { RevealText, MagneticButton, ScrollReveal } from '../common/MotionEngine';
import { Calendar, ArrowRight, Phone } from 'lucide-react';
import { useCMS } from '../../context/CMSContext';

interface FinalCTASectionProps {
  onNavigate: (path: string) => void;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({ onNavigate }) => {
  const { clinicSchedule, siteSettings } = useCMS();
  const phone = clinicSchedule?.phone || siteSettings?.primaryPhone || '+91 172 500 0000';

  return (
    <section className="py-24 lg:py-32 bg-[#04121D] grain-overlay text-[#F7F5EF] relative overflow-hidden">
      <AtmosphericBackdrop tone="dark" showContours={false} />
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center relative z-10 space-y-7">
        <div className="flex justify-center">
          <SectionLabel tone="dark">Begin Your Care</SectionLabel>
        </div>
        <RevealText
          as="h2"
          className="font-serif text-[clamp(2.25rem,4.6vw,4.1rem)] leading-[1.06] font-normal"
        >
          Clarity for your symptoms,{' '}
          <span className="italic text-[#B9E5DF]">confidence in your care.</span>
        </RevealText>
        <ScrollReveal delay={0.12}>
          <p className="text-[16px] leading-[1.72] text-[#F7F5EF]/76 max-w-2xl mx-auto">
            Book an in-person consultation with Dr. Akash Gandotra at Livasa Hospital, Sector 71,
            Mohali for gastroenterology, hepatology, advanced endoscopy, or metabolic care.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <MagneticButton
              onClick={() => onNavigate('/appointment')}
              className="btn-slide-gold inline-flex items-center gap-2.5 rounded-full bg-[#C6A674] text-[#081C2C] font-bold px-8 py-4 text-[14.5px] group"
            >
              <Calendar className="w-4 h-4" />
              Request Appointment
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
            <a
              href={`tel:${phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#F7F5EF]/22 hover:border-[#B9E5DF]/60 text-[#F7F5EF] font-semibold px-7 py-4 text-[14.5px] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#B9E5DF]" />
              Call OPD Desk
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

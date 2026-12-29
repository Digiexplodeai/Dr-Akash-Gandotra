import React from 'react';
import { DigestiveFlowScene } from '../3d/DigestiveFlowScene';
import { EditorialReveal, SectionLabel } from '../common/MotionPrimitives';
import { ArrowRight } from 'lucide-react';

interface JourneyInsideStoryProps {
  onNavigate: (path: string) => void;
}

export const JourneyInsideStory: React.FC<JourneyInsideStoryProps> = ({ onNavigate }) => {
  return (
    <section className="pt-20 pb-28 sm:py-28 bg-[#081C2C] text-[#F7F5EF] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-10 w-96 h-96 bg-[#007F80]/16 rounded-full blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-10 w-96 h-96 bg-[#C6A674]/10 rounded-full blur-[140px]"
      />

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <EditorialReveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="flex justify-center">
            <SectionLabel tone="dark">Signature Flow Visualisation</SectionLabel>
          </div>
          <h2 className="font-serif text-[clamp(1.95rem,3.8vw,3.25rem)] leading-[1.12] font-normal text-[#F7F5EF]">
            Your digestive system operates in{' '}
            <span className="italic text-[#B9E5DF]">continuous harmony.</span>
          </h2>
          <p className="text-[15px] sm:text-[16.5px] text-[#F7F5EF]/74 leading-relaxed max-w-2xl mx-auto">
            The liver, gallbladder, pancreas, stomach, and intestines work together as one
            connected axis. Understanding that flow is the foundation of accurate evaluation.
          </p>
        </EditorialReveal>

        {/* Interactive Flow Scene (mobile vertical stack preserved) */}
        <DigestiveFlowScene />

        <div className="mt-12 text-center pb-4 sm:pb-0 space-y-6">
          <p className="text-[12px] text-[#B9E5DF]/55 max-w-xl mx-auto">
            Interactive educational visual illustrating physiological connections. It does not
            constitute a medical diagnosis.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/patient-education')}
              className="inline-flex items-center gap-2 rounded-full bg-[#C6A674] hover:bg-[#d5b887] text-[#081C2C] font-bold px-7 py-3.5 text-[14px] transition-colors group"
            >
              Patient Education Guide
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/appointment')}
              className="rounded-full border border-[#F7F5EF]/22 hover:border-[#B9E5DF]/60 text-[#F7F5EF] font-semibold px-6 py-3.5 text-[14px] transition-colors"
            >
              Discuss Symptoms with Doctor
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { EditorialReveal, SectionLabel, LUXURY_EASE } from '../common/MotionPrimitives';
import { Calendar, MessageSquare, Microscope, FileCheck2, HeartHandshake } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    title: 'Book an appointment',
    desc: 'Choose a convenient weekday or Saturday OPD slot online or via the hospital desk.',
    icon: Calendar,
  },
  {
    num: '02',
    title: 'Medical consultation',
    desc: 'An unhurried discussion of your symptoms, medical history, medications, and prior reports.',
    icon: MessageSquare,
  },
  {
    num: '03',
    title: 'Clinical evaluation',
    desc: 'Targeted blood tests, imaging, or endoscopic assessment recommended only when clinically needed.',
    icon: Microscope,
  },
  {
    num: '04',
    title: 'Personalised treatment planning',
    desc: 'Clear, evidence-based guidance covering lifestyle, medications, or minimally invasive options.',
    icon: FileCheck2,
  },
  {
    num: '05',
    title: 'Follow-up care',
    desc: 'Structured review milestones to monitor recovery, liver parameters, and long-term comfort.',
    icon: HeartHandshake,
  },
];

export const PatientJourneyTimeline: React.FC = () => {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.78', 'end 0.55'],
  });
  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-[#F7F5EF] text-[#081C2C]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <EditorialReveal className="max-w-2xl mb-16">
          <SectionLabel>Patient Journey</SectionLabel>
          <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] mt-4 font-normal">
            What to expect,{' '}
            <span className="italic text-[#007F80]">step by step.</span>
          </h2>
          <p className="text-[15.5px] text-[#4A5A67] mt-4 leading-relaxed">
            Every visit follows a calm, transparent pathway from your first appointment enquiry to
            ongoing follow-up care at Livasa Hospital, Mohali.
          </p>
        </EditorialReveal>

        <div className="relative">
          {/* Desktop Scroll-linked Horizontal Connector */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[23px] left-0 right-0 h-px bg-[#081C2C]/12"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleX: lineScaleX, transformOrigin: '0% 50%' }}
            className="hidden lg:block absolute top-[23px] left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#007F80] via-[#C6A674] to-[#007F80]"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 relative z-10">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: LUXURY_EASE }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#F7F5EF] border border-[#081C2C]/15 flex items-center justify-center text-[#007F80] shadow-sm">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <span className="text-[11.5px] font-bold tracking-[0.2em] text-[#C6A674] tabular-nums lg:hidden">
                      {step.num}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <p className="hidden lg:block text-[11px] font-bold tracking-[0.2em] text-[#C6A674] tabular-nums">
                      STEP {step.num}
                    </p>
                    <h3 className="font-heading font-bold text-[16.5px] text-[#081C2C] leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-[13.5px] leading-relaxed text-[#4A5A67]">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

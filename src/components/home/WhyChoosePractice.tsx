import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionLabel } from '../common/MotionPrimitives';
import { SplitTextReveal, CinematicReveal } from '../common/LuxuryMotion';
import { AnimatedCounter } from '../common/MotionEngine';
import {
  MessageSquareText,
  Microscope,
  ClipboardList,
  HeartPulse,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const JOURNEY_STEPS = [
  {
    step: 1,
    icon: MessageSquareText,
    title: 'Consultation',
    desc: 'Calm, bilingual listening in English, Hindi, or Punjabi to understand symptoms and prior history.',
  },
  {
    step: 2,
    icon: Microscope,
    title: 'Evaluation',
    desc: 'Targeted blood tests, imaging, FibroScan, or endoscopy recommended strictly by clinical indication.',
  },
  {
    step: 3,
    icon: ClipboardList,
    title: 'Treatment Planning',
    desc: 'Clear, evidence-based medication, procedural, or lifestyle guidance tailored to your diagnosis.',
  },
  {
    step: 4,
    icon: HeartPulse,
    title: 'Follow-up Care',
    desc: 'Structured review of progress and long-term monitoring for liver, biliary, and digestive health.',
  },
];

/**
 * Phase 9 Section 07 — Animated 4-Stage Patient Care Journey
 * Deep Emerald (#064E47) -> Midnight Navy (#071D25) surface with progressive SVG connector
 * line draw, sequential stage activation, and click/hover focus.
 */
export const WhyChoosePractice: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [activeStep, setActiveStep] = useState<number>(1);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: '[data-p9-journey]', start: 'top 82%', once: true },
      });

      if (pathRef.current && typeof pathRef.current.getTotalLength === 'function') {
        const len = pathRef.current.getTotalLength();
        if (len > 0) {
          tl.fromTo(
            pathRef.current,
            { strokeDasharray: len, strokeDashoffset: len },
            { strokeDashoffset: 0, duration: 1.4, ease: 'expo.out' },
            0
          );
        }
      }

      tl.fromTo(
        '[data-p9-stage]',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.13,
          ease: 'expo.out',
          clearProps: 'transform',
        },
        0.1
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-[#064E47] via-[#073438] to-[#071D25] grain-overlay text-[#F7F8F5] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#008F83]/28 blur-[120px]"
      />

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12 lg:mb-14">
          <div>
            <SectionLabel tone="dark" index="05">
              Patient Journey
            </SectionLabel>
            <SplitTextReveal
              as="h2"
              className="font-heading font-bold text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.08] tracking-[-0.032em] mt-3 text-[#F7F8F5]"
            >
              Clarity at{' '}
              <span className="font-accent-serif text-[1.08em] font-medium text-[#B7E9DC]">
                every stage
              </span>{' '}
              of care.
            </SplitTextReveal>
          </div>
          <CinematicReveal delay={0.1}>
            <p className="text-[14.5px] text-[#F7F8F5]/76 max-w-[40ch] leading-relaxed">
              Structured outpatient care grounded in PGIMER hepatology training inside Livasa
              Hospital, Sector 71, Mohali.
            </p>
          </CinematicReveal>
        </div>

        <div data-p9-journey className="relative">
          {/* Desktop Horizontal Progressive Connector */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 20"
            preserveAspectRatio="none"
            className="hidden lg:block absolute top-[22px] left-[28px] right-[28px] w-[calc(100%-56px)] h-5 pointer-events-none"
          >
            <path d="M0 10 L1000 10" fill="none" stroke="rgba(247,248,245,0.16)" strokeWidth="1.2" />
            <path ref={pathRef} d="M0 10 L1000 10" fill="none" stroke="#B7E9DC" strokeWidth="2" />
          </svg>

          {/* Mobile Vertical Connector */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-4 bottom-4 left-[23px] w-px bg-[#B7E9DC]/35"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 lg:gap-6 relative z-10">
            {JOURNEY_STEPS.map((item) => {
              const Icon = item.icon;
              const isActive = item.step === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  data-p9-stage
                  onClick={() => setActiveStep(item.step)}
                  onMouseEnter={() => setActiveStep(item.step)}
                  className={`text-left flex lg:flex-col items-start gap-4 p-5 rounded-[24px] border transition-all duration-300 ${
                    isActive
                      ? 'bg-[#071D25]/66 border-[#B7E9DC]/35 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.45)]'
                      : 'bg-[#F7F8F5]/[0.04] border-[#F7F8F5]/10 hover:bg-[#F7F8F5]/[0.08]'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isActive
                        ? 'bg-[#B7E9DC] text-[#071D25] shadow-[0_12px_28px_-10px_rgba(183,233,220,0.5)]'
                        : 'bg-[#071D25] text-[#B7E9DC] border border-[#B7E9DC]/25'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C8AD7F] tabular-nums">
                      Step <AnimatedCounter value={item.step} padZero />
                    </p>
                    <h3 className="font-heading font-bold text-[20px] text-[#F7F8F5] leading-snug tracking-[-0.02em]">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.64] text-[#F7F8F5]/76">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

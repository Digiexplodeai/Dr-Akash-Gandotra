import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import { MEDIA } from '../../assets/media';
import { AtmosphericBackdrop } from '../common/AtmosphericBackdrop';
import { SectionLabel, LUXURY_EASE } from '../common/MotionPrimitives';
import { RevealText, MagneticButton, GSAP_EASE_EXPO } from '../common/MotionEngine';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface EndoscopySectionProps {
  onNavigate: (path: string) => void;
}

const HOTSPOTS = [
  {
    id: 'optics',
    x: 26,
    y: 41,
    index: '01',
    label: 'High-Definition Optical Tower',
    title: 'Clear mucosal visualisation.',
    desc: 'Diagnostic upper GI endoscopy and colonoscopy employ slender flexible optical scopes to examine the digestive lining closely for inflammation, ulcers, or polyps.',
  },
  {
    id: 'fluoroscopy',
    x: 44,
    y: 52,
    index: '02',
    label: 'Fluoroscopic Guidance',
    title: 'Supporting biliary & pancreatic care.',
    desc: 'During specialised procedures such as ERCP, endoscopic views are paired with imaging guidance to help evaluate and relieve bile or pancreatic duct obstructions.',
  },
  {
    id: 'monitoring',
    x: 68,
    y: 38,
    index: '03',
    label: 'Integrated Display & Monitoring',
    title: 'Calm, structured patient comfort.',
    desc: 'Sedation options, preparation instructions, and post-procedure recovery are discussed individually so every patient knows exactly what to expect before and after.',
  },
  {
    id: 'biopsy',
    x: 56,
    y: 63,
    index: '04',
    label: 'Targeted Sampling & Therapy',
    title: 'Answers in a single session.',
    desc: 'Where clinically indicated, minute tissue biopsies or polyp removals may be performed during the same procedure to guide precise follow-up treatment.',
  },
];

export const EndoscopySection: React.FC<EndoscopySectionProps> = ({ onNavigate }) => {
  const [activeId, setActiveId] = useState(HOTSPOTS[0].id);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const activeSpot = HOTSPOTS.find((h) => h.id === activeId) || HOTSPOTS[0];

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { clipPath: 'inset(6% 3% 6% 3% round 32px)', opacity: 0.72 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 32px)',
          opacity: 1,
          duration: 1.15,
          ease: GSAP_EASE_EXPO,
          scrollTrigger: { trigger: frame, start: 'top 80%', once: true },
        }
      );

      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.12 },
          {
            scale: 1,
            duration: 1.3,
            ease: GSAP_EASE_EXPO,
            scrollTrigger: { trigger: frame, start: 'top 80%', once: true },
          }
        );
      }
    }, frame);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 lg:py-32 bg-[#04121D] grain-overlay text-[#F7F5EF] relative">
      <AtmosphericBackdrop tone="dark" showContours={false} />

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-3xl">
            <SectionLabel tone="dark" index="05">
              Advanced Endoscopy Showcase
            </SectionLabel>
            <RevealText
              as="h2"
              className="font-serif text-[clamp(2.25rem,4.3vw,3.9rem)] leading-[1.06] mt-5 font-normal text-[#F7F5EF]"
            >
              Precision optics,{' '}
              <span className="italic text-[#B9E5DF]">calmly explained.</span>
            </RevealText>
          </div>
          <p className="text-[15.5px] leading-[1.7] text-[#F7F5EF]/70 max-w-[44ch]">
            Select any numbered marker on the illustrative suite to follow how diagnostic and
            therapeutic endoscopy work together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Showcase Frame with Floor Reflection */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div
              ref={frameRef}
              className="relative rounded-[32px] overflow-hidden border border-[#B9E5DF]/16 bg-[#081C2C] editorial-shadow-navy aspect-[16/10]"
            >
              <img
                ref={imgRef}
                src={MEDIA.endoscopySuiteLuxury}
                alt="Illustrative modern hospital endoscopy and fluoroscopy imaging suite"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover will-change-transform"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#04121D]/78 via-transparent to-[#04121D]/20 pointer-events-none"
              />

              {/* Animated Technical Leader Line SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <motion.line
                  initial={false}
                  animate={{
                    x1: activeSpot.x,
                    y1: activeSpot.y,
                    x2: activeSpot.x,
                    y2: 86,
                  }}
                  transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  stroke="rgba(198,166,116,0.55)"
                  strokeWidth="0.3"
                  strokeDasharray="1.4 1.4"
                />
              </svg>

              {/* Interactive Hotspots */}
              {HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    aria-label={`${spot.index}: ${spot.label}`}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[11px] font-bold tabular-nums transition-all duration-300 ${
                      isActive
                        ? 'bg-[#C6A674] text-[#081C2C] scale-115 shadow-[0_0_0_9px_rgba(198,166,116,0.2)]'
                        : 'bg-[#081C2C]/82 text-[#F7F5EF] border border-[#B9E5DF]/50 hover:bg-[#007F80]'
                    }`}
                  >
                    {spot.index}
                  </button>
                );
              })}

              {/* Glass Caption Overlay */}
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5 glass-navy rounded-2xl p-4 sm:p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSpot.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.24, ease: LUXURY_EASE }}
                    className="flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#C6A674]">
                        {activeSpot.index} / {activeSpot.label}
                      </p>
                      <p className="font-serif text-[15px] sm:text-[17px] text-[#F7F5EF]/95 mt-0.5 leading-snug">
                        {activeSpot.title}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Subtle Floor Reflection Glow */}
            <div
              aria-hidden="true"
              className="mx-8 h-8 rounded-b-full bg-gradient-to-b from-[#007F80]/18 to-transparent blur-xl pointer-events-none"
            />
            <p className="text-[11px] text-[#B9E5DF]/50 mt-1 tracking-wide">
              Illustrative architectural visual — actual equipment configuration is determined by
              clinical procedure at Livasa Hospital.
            </p>
          </div>

          {/* Minimal Hairline Chapter List */}
          <div className="lg:col-span-5 divide-y divide-[#F7F5EF]/10 border-y border-[#F7F5EF]/10">
            {HOTSPOTS.map((spot) => {
              const isActive = spot.id === activeId;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveId(spot.id)}
                  className={`w-full text-left py-6 transition-all duration-300 group ${
                    isActive ? 'opacity-100' : 'opacity-58 hover:opacity-90'
                  }`}
                >
                  <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em]">
                    <span className="text-[#C6A674] tabular-nums">{spot.index}</span>
                    <span className={isActive ? 'text-[#B9E5DF]' : 'text-[#F7F5EF]/60'}>
                      {spot.label}
                    </span>
                  </div>
                  <h3 className="font-serif text-[22px] text-[#F7F5EF] mt-2 font-normal leading-snug flex items-center justify-between gap-3">
                    <span>{spot.title}</span>
                    <span
                      className={`h-px transition-all duration-500 ${
                        isActive ? 'w-8 bg-[#C6A674]' : 'w-0 bg-[#F7F5EF]/40 group-hover:w-5'
                      }`}
                    />
                  </h3>
                  <p className="text-[13.5px] leading-[1.7] text-[#F7F5EF]/72 mt-2">
                    {spot.desc}
                  </p>
                </button>
              );
            })}

            <div className="pt-7 pb-2">
              <MagneticButton
                onClick={() => onNavigate('/endoscopy')}
                className="btn-slide-gold inline-flex items-center gap-2.5 rounded-full bg-[#C6A674] text-[#081C2C] font-bold px-7 py-3.5 text-[14px] group"
              >
                Explore Endoscopy Procedures
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

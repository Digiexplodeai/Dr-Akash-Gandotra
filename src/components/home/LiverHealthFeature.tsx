import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MEDIA } from '../../assets/media';
import { AtmosphericBackdrop } from '../common/AtmosphericBackdrop';
import { SectionLabel, LUXURY_EASE } from '../common/MotionPrimitives';
import { RevealText, MagneticButton } from '../common/MotionEngine';
import { ArrowRight } from 'lucide-react';

interface LiverHealthFeatureProps {
  onNavigate: (path: string) => void;
}

const STAGES = [
  {
    step: '01',
    title: 'Silent Metabolic Change',
    desc: 'Fatty liver often develops quietly over years with few outward signs — routine liver blood tests and ultrasound can reveal it early before tissue stress deepens.',
    region: 'Right & Left Hepatic Lobes',
    camera: { scale: 1.0, x: 0, y: 0 },
    reticle: { x: 42, y: 44 },
  },
  {
    step: '02',
    title: 'Inflammation & Warning Signs',
    desc: 'Persistent fatigue, yellowing of eyes, dark urine, abdominal fullness, or elevated LFTs merit structured hepatology evaluation rather than guesswork.',
    region: 'Hepatic Parenchyma & Ducts',
    camera: { scale: 1.24, x: -5, y: 3 },
    reticle: { x: 56, y: 49 },
  },
  {
    step: '03',
    title: 'Clarity Through Specialist Care',
    desc: 'Non-invasive stiffness assessment (FibroScan), targeted viral hepatitis management, and long-term cirrhosis monitoring help protect liver function calmly.',
    region: 'Biliary & Portal Axis',
    camera: { scale: 1.28, x: 6, y: -5 },
    reticle: { x: 47, y: 63 },
  },
];

export const LiverHealthFeature: React.FC<LiverHealthFeatureProps> = ({ onNavigate }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [manualLock, setManualLock] = useState(false);
  const chapterRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeStage = STAGES[activeIdx];

  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 1024) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (manualLock) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.stage);
            if (!Number.isNaN(idx)) setActiveIdx(idx);
          }
        });
      },
      { rootMargin: '-38% 0px -42% 0px', threshold: 0.1 }
    );

    chapterRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [manualLock]);

  const handleSelect = (idx: number) => {
    setManualLock(true);
    setActiveIdx(idx);
    window.setTimeout(() => setManualLock(false), 3200);
  };

  return (
    <section className="py-24 lg:py-32 bg-[#04121D] grain-overlay text-[#F7F5EF] relative">
      <AtmosphericBackdrop tone="dark" />

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Documentary Chapters (scroll-driven on desktop) */}
          <div className="lg:col-span-6 space-y-10">
            <div>
              <SectionLabel tone="dark" index="04">
                Liver Health · Documentary
              </SectionLabel>
              <RevealText
                as="h2"
                className="font-serif text-[clamp(2.25rem,4.2vw,3.85rem)] leading-[1.06] text-[#F7F5EF] mt-5 font-normal"
              >
                Liver disease is often silent.{' '}
                <span className="italic text-[#B9E5DF]">Clarity comes early.</span>
              </RevealText>
              <p className="text-[16px] leading-[1.76] text-[#F7F5EF]/74 mt-5 max-w-[54ch]">
                Because internal liver tissue has no pain fibres, fatty liver, chronic viral
                hepatitis, and early fibrosis frequently progress unnoticed. Timely hepatology
                review turns silent risk into a clear, actionable care plan.
              </p>
            </div>

            <div className="space-y-4 lg:space-y-20 lg:py-8 border-l border-[#B9E5DF]/14 pl-6 sm:pl-8">
              {STAGES.map((stage, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={stage.step}
                    ref={(el) => {
                      chapterRefs.current[idx] = el;
                    }}
                    data-stage={idx}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    className={`relative w-full text-left block py-4 transition-opacity duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[29px] sm:-left-[37px] top-6 w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                        isActive
                          ? 'bg-[#C6A674] ring-4 ring-[#C6A674]/22 scale-125'
                          : 'bg-[#B9E5DF]/35 ring-4 ring-[#04121D]'
                      }`}
                    />
                    <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em]">
                      <span className="text-[#C6A674] tabular-nums">{stage.step}</span>
                      <span className="text-[#F7F5EF]/25">/</span>
                      <span className="text-[#B9E5DF]/80">{stage.region}</span>
                    </div>
                    <h3 className="font-serif text-[clamp(1.6rem,2.4vw,2.15rem)] text-[#F7F5EF] mt-2 font-normal leading-snug">
                      {stage.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.72] text-[#F7F5EF]/72 mt-2.5 max-w-[50ch]">
                      {stage.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <MagneticButton
                onClick={() => onNavigate('/hepatology')}
                className="btn-slide-gold inline-flex items-center gap-2.5 rounded-full bg-[#C6A674] text-[#081C2C] font-bold px-7 py-3.5 text-[14px] group"
              >
                Explore Hepatology Care
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
              <button
                type="button"
                onClick={() => onNavigate('/liver-health')}
                className="link-underline text-[14px] font-semibold text-[#B9E5DF] hover:text-white transition-colors"
              >
                Read Liver Health Guide
              </button>
            </div>
          </div>

          {/* Right Sticky Sculptural Liver Visual */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="rounded-[32px] overflow-hidden border border-[#B9E5DF]/14 bg-[#081C2C] editorial-shadow-navy aspect-[4/3.6] relative">
              <motion.img
                src={MEDIA.liverAnatomyEditorial}
                alt="Anatomical illustration of the human liver, gallbladder, and biliary tree"
                loading="lazy"
                referrerPolicy="no-referrer"
                animate={{
                  scale: activeStage.camera.scale,
                  x: `${activeStage.camera.x}%`,
                  y: `${activeStage.camera.y}%`,
                }}
                transition={{ duration: 0.95, ease: LUXURY_EASE }}
                className="w-full h-full object-cover will-change-transform"
              />

              {/* Dark Atmospheric Vignette */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#04121D]/82 via-transparent to-[#04121D]/18 pointer-events-none"
              />

              {/* Animated Focus Reticle */}
              <motion.div
                aria-hidden="true"
                animate={{ left: `${activeStage.reticle.x}%`, top: `${activeStage.reticle.y}%` }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              >
                <span className="block w-14 h-14 rounded-full border border-[#C6A674]/70 animate-pulse" />
                <span className="absolute inset-0 m-auto w-2.5 h-2.5 rounded-full bg-[#C6A674]" />
              </motion.div>

              {/* Minimal Bottom Chapter Caption */}
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5 glass-navy rounded-2xl px-5 py-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.step}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25, ease: LUXURY_EASE }}
                    className="flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#C6A674]">
                        Chapter {activeStage.step} · {activeStage.region}
                      </p>
                      <p className="font-serif text-[17px] text-[#F7F5EF] mt-0.5 leading-snug">
                        {activeStage.title}
                      </p>
                    </div>
                    <span className="text-[11px] font-bold tabular-nums text-[#B9E5DF]/70 shrink-0">
                      {activeStage.step}/03
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#B9E5DF]/50 text-right mt-4">
              Hepatic &amp; Biliary Anatomy · Educational Visualisation Only
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

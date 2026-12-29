import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MEDIA } from '../../assets/media';
import { SectionLabel, LUXURY_EASE } from '../common/MotionPrimitives';
import {
  SplitTextReveal,
  CinematicImageMask,
  ScrollLinkedTransform,
  MagneticCTA,
  AnimatedAccordion,
} from '../common/LuxuryMotion';
import { ArrowRight } from 'lucide-react';

interface EndoscopyShowcaseProps {
  onNavigate: (path: string) => void;
}

const HOTSPOTS = [
  {
    id: 'optics',
    x: 60,
    y: 44,
    index: '01',
    label: 'Optical Lens Assembly',
    title: 'Clear mucosal visualisation.',
    desc: 'Flexible optical endoscopes examine the digestive lining closely for inflammation, ulcers, or polyps.',
  },
  {
    id: 'illumination',
    x: 52,
    y: 54,
    index: '02',
    label: 'Coaxial Illumination',
    title: 'Balanced diagnostic contrast.',
    desc: 'Focused illumination supports steady evaluation during upper GI endoscopy and colonoscopy.',
  },
  {
    id: 'shaft',
    x: 30,
    y: 65,
    index: '03',
    label: 'Flexible Articulation',
    title: 'Guided, calm manoeuvrability.',
    desc: 'Paired with fluoroscopy where indicated, specialised ERCP and EUS scopes assess biliary and pancreatic ducts.',
  },
  {
    id: 'therapy',
    x: 68,
    y: 36,
    index: '04',
    label: 'Targeted Sampling',
    title: 'Evaluation & therapy together.',
    desc: 'When clinically indicated, targeted biopsies or polyp removals may be performed during the same procedure.',
  },
];

/**
 * Phase 9 Section 06 — Porcelain White Endoscopy Technology Showcase
 * Contrasts the dark anatomy stage above with a crisp Apple-style optical launch layout
 * featuring the new Leica-inspired macro distal tip photo, SVG annotation lines, and accordions.
 */
export const EndoscopyShowcase: React.FC<EndoscopyShowcaseProps> = ({ onNavigate }) => {
  const [activeId, setActiveId] = useState(HOTSPOTS[0].id);
  const [viewMode, setViewMode] = useState<'optics' | 'suite'>('optics');
  const active = HOTSPOTS.find((h) => h.id === activeId) || HOTSPOTS[0];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F7F8F5] text-[#071D25] relative overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div>
            <SectionLabel index="04">Endoscopy Optics</SectionLabel>
            <SplitTextReveal
              as="h2"
              className="font-heading font-bold text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.06] tracking-[-0.032em] mt-3 text-[#071D25]"
            >
              Precision optics,{' '}
              <span className="font-accent-serif text-[1.08em] font-medium text-[#064E47]">
                calmly explained.
              </span>
            </SplitTextReveal>
          </div>

          <div className="inline-flex items-center p-1 rounded-full bg-[#ECEFE9] border border-[#071D25]/8 self-start lg:self-auto">
            {(
              [
                { id: 'optics', label: 'Optical Macro' },
                { id: 'suite', label: 'Suite Overview' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setViewMode(m.id)}
                className={`relative px-4 py-2 rounded-full text-[12px] font-bold transition-colors whitespace-nowrap ${
                  viewMode === m.id ? 'text-[#F7F8F5]' : 'text-[#45585F] hover:text-[#071D25]'
                }`}
              >
                {viewMode === m.id && (
                  <motion.span
                    layoutId="p9-optics-pill"
                    transition={{ duration: 0.28, ease: LUXURY_EASE }}
                    className="absolute inset-0 rounded-full bg-[#071D25]"
                  />
                )}
                <span className="relative z-10">{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: High-Contrast Dark Optical Launch Frame */}
          <div className="lg:col-span-7">
            <CinematicImageMask className="relative rounded-[28px] bg-[#071D25] border border-[#071D25]/12 aspect-[4/3] sm:aspect-[16/10] overflow-hidden shadow-[0_32px_68px_-28px_rgba(7,29,37,0.3)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={viewMode}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.34, ease: LUXURY_EASE }}
                  className="w-full h-full"
                >
                  <ScrollLinkedTransform speed={7} className="w-full h-[110%] -mt-[5%]">
                    <img
                      src={
                        viewMode === 'optics'
                          ? MEDIA.bentoEndoscopyMacro
                          : MEDIA.endoscopySuiteLuxury
                      }
                      alt={
                        viewMode === 'optics'
                          ? 'Illustrative precision endoscope optical tip macro'
                          : 'Illustrative modern hospital endoscopy imaging suite'
                      }
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </ScrollLinkedTransform>
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071D25]/82 via-transparent to-[#071D25]/18 pointer-events-none"
              />

              {/* Technical SVG Annotation Line */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <motion.line
                  key={active.id}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.85 }}
                  transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  x1={active.x}
                  y1={active.y}
                  x2={active.x}
                  y2={82}
                  stroke="#B7E9DC"
                  strokeWidth="0.34"
                />
              </svg>

              {/* Numbered Hotspots */}
              {HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    aria-label={`${spot.index}: ${spot.label}`}
                    aria-pressed={isActive}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    className={`hotspot-ring absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-[10.5px] font-bold tabular-nums transition-all duration-300 ${
                      isActive
                        ? 'bg-[#B7E9DC] text-[#071D25] scale-115 shadow-[0_0_0_6px_rgba(0,143,131,0.28)] z-20'
                        : 'bg-[#071D25]/86 text-[#F7F8F5] border border-[#B7E9DC]/55 hover:bg-[#008F83] z-10'
                    }`}
                  >
                    {spot.index}
                  </button>
                );
              })}

              {/* Frosted Glass Inspection Caption */}
              <div className="absolute inset-x-4 bottom-4 rounded-[18px] glass-dark px-5 py-3.5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.24, ease: LUXURY_EASE }}
                  >
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#B7E9DC]">
                      {active.index} · {active.label}
                    </p>
                    <p className="font-heading font-bold text-[16.5px] text-[#F7F8F5] leading-snug mt-0.5 tracking-[-0.015em]">
                      {active.title}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </CinematicImageMask>
            <p className="text-[12px] text-[#45585F] mt-3">
              Illustrative photography only — does not represent specific branded hardware or
              hospital configuration.
            </p>
          </div>

          {/* Right: Clean Modern Accordion Spec Index */}
          <div className="lg:col-span-5 divide-y divide-[#071D25]/10 border-y border-[#071D25]/10">
            {HOTSPOTS.map((spot) => {
              const isActive = spot.id === activeId;
              return (
                <AnimatedAccordion
                  key={spot.id}
                  isOpen={isActive}
                  onToggle={() => setActiveId(spot.id)}
                  tone="light"
                  eyebrow={
                    <div className="flex items-center gap-2.5 text-[10.5px] font-bold uppercase tracking-[0.18em]">
                      <span className="text-[#008F83] tabular-nums">{spot.index}</span>
                      <span className={isActive ? 'text-[#071D25]' : 'text-[#45585F]'}>
                        {spot.label}
                      </span>
                    </div>
                  }
                  title={spot.title}
                >
                  <p className="text-[14px] leading-relaxed text-[#45585F]">{spot.desc}</p>
                </AnimatedAccordion>
              );
            })}

            <div className="pt-6 pb-2">
              <MagneticCTA
                onClick={() => onNavigate('/endoscopy')}
                className="btn-slide-dark inline-flex items-center gap-2.5 rounded-full bg-[#071D25] text-[#F7F8F5] px-6 py-3.5 text-[13px] font-bold group"
              >
                <span>Explore Endoscopy</span>
                <ArrowRight className="w-4 h-4 editorial-arrow" />
              </MagneticCTA>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

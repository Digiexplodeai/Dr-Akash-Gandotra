import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MEDIA } from '../../assets/media';
import { SectionLabel, LUXURY_EASE } from '../common/MotionPrimitives';
import { RevealText, MaskedImageReveal, ScrollReveal, MagneticButton } from '../common/MotionEngine';
import { ArrowRight, Calendar } from 'lucide-react';

interface WeightManagementSectionProps {
  onNavigate: (path: string) => void;
}

const STAGES = [
  {
    id: 'baseline',
    step: '01',
    title: 'Baseline Assessment',
    desc: 'Comprehensive review of metabolic health, fatty liver screening, medical history, and nutrition readiness before discussing any endoscopic option.',
  },
  {
    id: 'suturing',
    step: '02',
    title: 'Incisionless Endoscopic Suturing',
    desc: 'Performed through the mouth using a flexible endoscope equipped with a suturing device — no external abdominal incisions.',
  },
  {
    id: 'contour',
    step: '03',
    title: 'Sleeve Contour & Long-Term Support',
    desc: 'The stomach is gently shaped into a narrower sleeve contour to help support portion awareness alongside ongoing dietary and lifestyle follow-up.',
  },
];

export const WeightManagementSection: React.FC<WeightManagementSectionProps> = ({ onNavigate }) => {
  const [stageIdx, setStageIdx] = useState(2);
  const currentStage = STAGES[stageIdx];

  return (
    <section
      id="endoscopic-weight-management"
      className="py-24 lg:py-28 bg-[#EFECE3]/65 text-[#081C2C] relative overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Narrative & Stage Switcher */}
          <div className="lg:col-span-6 space-y-7">
            <div>
              <SectionLabel index="06">Endoscopic Weight Management</SectionLabel>
              <RevealText
                as="h2"
                className="font-serif text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.1] mt-4 font-normal"
              >
                A thoughtful, non-surgical path to{' '}
                <span className="italic text-[#007F80]">metabolic health.</span>
              </RevealText>
              <ScrollReveal delay={0.1}>
                <p className="text-[16px] leading-[1.74] text-[#4A5A67] mt-4 max-w-[54ch]">
                  For adults exploring medically supervised weight care — particularly when fatty
                  liver or metabolic strain is present — endoscopic sleeve gastroplasty (ESG) may
                  be evaluated during consultation.
                </p>
              </ScrollReveal>
            </div>

            <div className="space-y-2.5">
              {STAGES.map((st, idx) => {
                const active = idx === stageIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStageIdx(idx)}
                    className={`w-full text-left rounded-[22px] p-5 border transition-all duration-300 ${
                      active
                        ? 'bg-white border-[#007F80]/35 shadow-[0_18px_40px_-24px_rgba(8,28,44,0.2)]'
                        : 'bg-transparent border-[#081C2C]/10 hover:bg-white/60'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`text-[12px] font-bold tracking-[0.18em] tabular-nums mt-0.5 shrink-0 ${
                          active ? 'text-[#C6A674]' : 'text-[#081C2C]/40'
                        }`}
                      >
                        {st.step}
                      </span>
                      <div>
                        <h3 className="font-heading font-bold text-[15.5px] text-[#081C2C]">
                          {st.title}
                        </h3>
                        <p className="text-[13.5px] leading-relaxed text-[#4A5A67] mt-1">
                          {st.desc}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-3 pt-1">
              <MagneticButton
                onClick={() => onNavigate('/appointment')}
                className="btn-slide-dark inline-flex items-center gap-2 rounded-full bg-[#081C2C] text-[#F7F5EF] px-7 py-3.5 text-[14px] font-semibold group"
              >
                <Calendar className="w-4 h-4 text-[#C6A674]" />
                Book Weight Management Consultation
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
              <p className="text-[12px] text-[#4A5A67]/85 max-w-[54ch] leading-relaxed">
                Individual eligibility, benefits, and limitations vary. No specific weight-loss
                outcome is guaranteed; long-term results rely on sustained nutritional habits and
                follow-up care.
              </p>
            </div>
          </div>

          {/* Lifestyle Image + Interactive Educational ESG Stage Diagram */}
          <div className="lg:col-span-6 space-y-5">
            <MaskedImageReveal className="rounded-[30px] overflow-hidden border border-[#081C2C]/8 editorial-shadow aspect-[4/3]">
              <img
                src={MEDIA.weightManagementLifestyle}
                alt="Mindful nutrition and digestive wellness still life"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </MaskedImageReveal>

            <div className="rounded-[26px] mesh-midnight text-[#F7F5EF] p-6 sm:p-7 border border-[#C6A674]/22 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-5 flex items-center justify-center">
                <svg
                  viewBox="0 0 180 130"
                  className="w-full max-w-[175px] h-auto"
                  role="img"
                  aria-label={`Conceptual stomach illustration: ${currentStage.title}`}
                >
                  {/* Ghost baseline reference */}
                  <path
                    d="M62 16 C98 10, 134 28, 132 64 C130 98, 96 114, 62 106 C38 100, 34 82, 46 74 C58 66, 74 74, 76 54 C78 36, 56 26, 62 16 Z"
                    fill="none"
                    stroke="rgba(185,229,223,0.22)"
                    strokeWidth="1.2"
                    strokeDasharray="3 4"
                  />

                  {/* Morphing Stomach Shape */}
                  <motion.path
                    animate={{
                      d:
                        stageIdx === 0
                          ? 'M62 16 C98 10, 134 28, 132 64 C130 98, 96 114, 62 106 C38 100, 34 82, 46 74 C58 66, 74 74, 76 54 C78 36, 56 26, 62 16 Z'
                          : stageIdx === 1
                          ? 'M62 16 C88 14, 114 32, 112 64 C110 94, 86 110, 62 106 C42 102, 38 82, 50 74 C60 66, 74 72, 74 52 C74 36, 58 24, 62 16 Z'
                          : 'M62 16 C82 14, 92 34, 90 64 C88 92, 78 108, 62 106 C46 104, 44 82, 54 74 C62 66, 68 70, 68 50 C68 34, 58 22, 62 16 Z',
                    }}
                    transition={{ duration: 0.65, ease: LUXURY_EASE }}
                    fill="rgba(0,127,128,0.46)"
                    stroke="#C6A674"
                    strokeWidth="1.9"
                  />

                  {/* Suturing Markers on Stage 2 */}
                  {stageIdx === 1 && (
                    <g stroke="#F7F5EF" strokeWidth="1.6" strokeLinecap="round">
                      <line x1="88" y1="36" x2="100" y2="36" />
                      <line x1="92" y1="54" x2="104" y2="54" />
                      <line x1="90" y1="72" x2="102" y2="72" />
                      <line x1="80" y1="90" x2="92" y2="90" />
                    </g>
                  )}

                  <text
                    x="90"
                    y="124"
                    textAnchor="middle"
                    fill="#C6A674"
                    fontSize="8.5"
                    fontFamily="Manrope, sans-serif"
                    letterSpacing="1.4"
                  >
                    {stageIdx === 0 ? 'BASELINE' : stageIdx === 1 ? 'INTERNAL SUTURES' : 'SLEEVE CONTOUR'}
                  </text>
                </svg>
              </div>
              <div className="sm:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStage.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25, ease: LUXURY_EASE }}
                    className="space-y-1.5"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C6A674]">
                      Stage {currentStage.step} · Educational Diagram
                    </p>
                    <h4 className="font-serif text-[19px] text-[#F7F5EF] font-normal">
                      {currentStage.title}
                    </h4>
                    <p className="text-[13px] leading-relaxed text-[#F7F5EF]/76">
                      {currentStage.desc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

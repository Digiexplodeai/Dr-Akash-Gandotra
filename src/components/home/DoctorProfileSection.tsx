import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCMS } from '../../context/CMSContext';
import { DOCTOR_PORTRAIT_PRIMARY, resolveSafeImageUrl } from '../../assets/media';
import { SectionLabel, LUXURY_EASE } from '../common/MotionPrimitives';
import {
  SplitTextReveal,
  CinematicImageMask,
  ScrollLinkedTransform,
  CinematicReveal,
  MagneticCTA,
} from '../common/LuxuryMotion';
import { ChampagneRule } from '../common/MotionEngine';
import { ArrowRight, ChevronDown, CheckCircle2 } from 'lucide-react';

interface DoctorProfileSectionProps {
  onNavigate: (path: string) => void;
}

const PILLARS = [
  {
    index: '01',
    title: 'PGIMER Hepatology',
    desc: 'Super-specialty DM Hepatology training focused on liver and biliary disease evaluation.',
  },
  {
    index: '02',
    title: 'Therapeutic Endoscopy',
    desc: 'Upper GI endoscopy, colonoscopy, therapeutic ERCP, and Endoscopic Ultrasound (EUS).',
  },
  {
    index: '03',
    title: 'Evidence-Led Plans',
    desc: 'Clear diagnostic pathways grounded in clinical indication and unhurried dialogue.',
  },
];

/**
 * Phase 9 Section 04 — Premium Doctor Profile
 * Removes generic desk/lounge stock imagery in favor of the verified original doctor portrait
 * inside a sculpted Midnight Navy studio frame with scroll-linked drift & expandable bio.
 */
export const DoctorProfileSection: React.FC<DoctorProfileSectionProps> = ({ onNavigate }) => {
  const { doctorProfile, clinicSchedule } = useCMS();
  const [expanded, setExpanded] = useState(false);

  const portraitSrc = resolveSafeImageUrl(doctorProfile?.photos?.hero, DOCTOR_PORTRAIT_PRIMARY);
  const doctorName = doctorProfile?.name || 'Dr. Akash Gandotra';
  const qualifications =
    doctorProfile?.qualifications || 'MBBS, MD Medicine, DM Hepatology (PGIMER)';
  const hospital = clinicSchedule?.hospitalName || doctorProfile?.hospital || 'Livasa Hospital';

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#ECEFE9] text-[#071D25] relative overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Original Verified Portrait Frame — No Generic Interior Stock Photos */}
          <div className="lg:col-span-5 relative">
            <ScrollLinkedTransform speed={8}>
              <CinematicImageMask
                direction="up"
                className="relative rounded-[28px] bg-gradient-to-br from-[#071D25] via-[#064E47] to-[#071D25] aspect-[4/4.6] overflow-hidden shadow-[0_32px_68px_-28px_rgba(7,29,37,0.34)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_25%,rgba(183,233,220,0.22),transparent_58%)]"
                />
                <img
                  src={portraitSrc}
                  alt={`${doctorName} — ${qualifications}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top relative z-[1]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#071D25]/90 via-[#071D25]/40 to-transparent z-[2]"
                />
                <div className="absolute bottom-5 left-6 right-6 z-[3] flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#B7E9DC]">
                      Consultant Specialist
                    </p>
                    <p className="font-heading font-bold text-[19px] text-[#F7F8F5] tracking-[-0.02em]">
                      {doctorName}
                    </p>
                  </div>
                  <p className="text-[11px] font-semibold text-[#C8AD7F] text-right">
                    {hospital}
                    <br />
                    OPD Room No. 20
                  </p>
                </div>
              </CinematicImageMask>
            </ScrollLinkedTransform>
          </div>

          {/* Crisp Modern Biography */}
          <div className="lg:col-span-7 space-y-6 lg:pl-6">
            <div className="space-y-4">
              <SectionLabel index="02">The Specialist</SectionLabel>
              <SplitTextReveal
                as="h2"
                className="font-heading font-bold text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.06] tracking-[-0.032em] text-[#071D25]"
              >
                Super-specialty depth with{' '}
                <span className="font-accent-serif text-[1.08em] font-medium text-[#064E47]">
                  calm, human
                </span>{' '}
                clarity.
              </SplitTextReveal>
              <CinematicReveal delay={0.1}>
                <p className="text-[16px] leading-[1.72] text-[#45585F] max-w-[58ch]">
                  Combining DM Hepatology training from PGIMER with advanced diagnostic and
                  therapeutic endoscopy, {doctorName} guides patients across Chandigarh Tricity
                  through silent liver changes, recurring digestive symptoms, and
                  pancreaticobiliary evaluations with precision.
                </p>
              </CinematicReveal>
            </div>

            <ChampagneRule />

            {/* Structured Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-6">
              {PILLARS.map((item, idx) => (
                <CinematicReveal
                  key={item.index}
                  delay={0.07 + idx * 0.08}
                  className="rounded-[20px] bg-[#F7F8F5] border border-[#071D25]/8 p-5 space-y-2"
                >
                  <p className="text-[11px] font-bold tracking-[0.18em] text-[#008F83] tabular-nums">
                    {item.index}
                  </p>
                  <h3 className="font-heading font-bold text-[16.5px] text-[#071D25] leading-snug tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-[1.6] text-[#45585F]">{item.desc}</p>
                </CinematicReveal>
              ))}
            </div>

            {/* Expandable Read More Clinical Profile */}
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.34, ease: LUXURY_EASE }}
                  className="overflow-hidden"
                >
                  <div className="rounded-[22px] bg-[#F7F8F5] border border-[#071D25]/10 p-6 space-y-4">
                    <p className="text-[14.5px] leading-[1.72] text-[#45585F]">
                      Consultations focus on helping patients understand what their symptoms,
                      imaging, and blood tests actually mean before recommending any procedure.
                      Where endoscopy, ERCP, or EUS is clinically indicated, every step — including
                      preparation, sedation options, and expected follow-up — is explained clearly
                      in English, Hindi, or Punjabi.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13px] text-[#071D25]/88">
                      {[
                        'MBBS & MD Medicine foundation',
                        'DM Hepatology — PGIMER Chandigarh',
                        'OPD consultation: Mon–Fri & Saturday morning',
                        `${hospital}, Sector 71, Mohali`,
                      ].map((line) => (
                        <div key={line} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#008F83] shrink-0" />
                          <span>{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <CinematicReveal
              delay={0.18}
              className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#071D25]/10"
            >
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#064E47] hover:text-[#008F83] transition-colors"
                >
                  <span>{expanded ? 'Show Less' : 'Read More'}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <span className="text-[#071D25]/25" aria-hidden="true">|</span>
                <p className="text-[12.5px] font-semibold text-[#45585F]">{qualifications}</p>
              </div>

              <MagneticCTA
                onClick={() => onNavigate('/about')}
                className="btn-slide-dark inline-flex items-center gap-2 rounded-full bg-[#071D25] text-[#F7F8F5] px-6 py-3.5 text-[13px] font-bold group"
              >
                <span>Full Credentials</span>
                <ArrowRight className="w-4 h-4 editorial-arrow" />
              </MagneticCTA>
            </CinematicReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

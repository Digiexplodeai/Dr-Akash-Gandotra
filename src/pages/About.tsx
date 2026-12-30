import React from 'react';
import { useCMS } from '../context/CMSContext';
import { DOCTOR_PORTRAIT_PRIMARY, resolveSafeImageUrl } from '../assets/media';
import { SectionLabel } from '../components/common/MotionPrimitives';
import {
  AnimatedGradient,
  MaskedTextReveal,
  CinematicImageReveal,
  ChampagneRule,
  CinematicReveal,
  MagneticButton,
} from '../components/common/LuxuryMotion';
import { Calendar, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutProps {
  onNavigate: (path: string) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const { doctorProfile, clinicSchedule } = useCMS();
  const portraitSrc = resolveSafeImageUrl(
    doctorProfile.photos?.about || doctorProfile.photos?.hero,
    DOCTOR_PORTRAIT_PRIMARY
  );
  const hospital = clinicSchedule?.hospitalName || doctorProfile.hospital || 'Livasa Hospital';

  return (
    <div className="pt-20 pb-20 bg-[#F7F8F5] text-[#071D25]">
      {/* Sharp Architectural Editorial Header */}
      <section className="bg-[#071D25] text-[#F7F8F5] py-16 sm:py-20 relative overflow-hidden grain-overlay">
        <AnimatedGradient tone="dark" showContours={false} />
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 relative z-10 space-y-4">
          <SectionLabel tone="dark" index="01">
            Medical Monograph &amp; Credentials
          </SectionLabel>
          <MaskedTextReveal
            as="h1"
            triggerOnScroll={false}
            className="font-heading text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.04] font-bold tracking-[-0.028em] text-[#F7F8F5]"
          >
            About <span className="italic text-[#C8AD7F]">{doctorProfile.name}</span>
          </MaskedTextReveal>
          <p className="text-[15.5px] sm:text-[17px] text-[#B7E9DC]/85 max-w-[60ch] leading-relaxed">
            {doctorProfile.qualifications} — {doctorProfile.designation} at {hospital}, Sector 71, Mohali.
          </p>
        </div>
      </section>

      {/* Main Profile Monograph */}
      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 -mt-8 relative z-20">
        <div className="bg-[#F7F8F5] border border-[#071D25]/12 border-t-2 border-t-[#C8AD7F] p-6 sm:p-10 lg:p-14 shadow-[0_30px_70px_-34px_rgba(6,28,36,0.22)] space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 space-y-0">
              <CinematicImageReveal
                direction="up"
                className="bg-[#071D25] border border-[#C8AD7F]/28 aspect-[4/4.8] overflow-hidden"
              >
                <img
                  src={portraitSrc}
                  alt={doctorProfile.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </CinematicImageReveal>
              <div className="p-5 bg-[#071D25] text-[#F7F8F5] border-t border-[#C8AD7F]/25">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#C8AD7F]">
                  {hospital}
                </p>
                <p className="text-[13px] text-[#B7E9DC]/85 mt-1">
                  {doctorProfile.location} · OPD Block, Room No. 20
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#008F83]">
                  Senior Consultant
                </p>
                <MaskedTextReveal
                  as="h2"
                  className="font-heading text-[clamp(2rem,3.4vw,3rem)] font-bold tracking-[-0.028em] text-[#071D25] leading-[1.08]"
                >
                  {doctorProfile.name}
                </MaskedTextReveal>
                <p className="text-[15px] font-semibold text-[#A68A5C]">
                  {doctorProfile.qualifications}
                </p>
              </div>

              <ChampagneRule />

              <CinematicReveal delay={0.1} className="space-y-4 text-[15.5px] leading-[1.78] text-[#3B4C51] max-w-[66ch]">
                <p>{doctorProfile.bioSummary}</p>
                <p>
                  Having completed DM in Hepatology from the{' '}
                  <strong className="text-[#071D25] font-semibold">
                    Postgraduate Institute of Medical Education and Research (PGIMER), Chandigarh
                  </strong>
                  , Dr. Gandotra brings super-specialty academic rigor and clinical experience to the
                  evaluation of liver diseases, cirrhosis, viral hepatitis, and metabolic fatty liver.
                </p>
                <p>
                  In gastrointestinal medicine, his practice emphasizes careful endoscopic mucosal
                  assessment, indication-driven procedures, and calm, transparent patient
                  communication.
                </p>
              </CinematicReveal>

              <div className="pt-2">
                <MagneticButton
                  onClick={() => onNavigate('/appointment')}
                  className="btn-slide-dark inline-flex items-center gap-2.5 bg-[#071D25] text-[#F7F8F5] px-7 py-4 text-[12.5px] font-semibold uppercase tracking-[0.14em] group"
                >
                  <Calendar className="w-4 h-4 text-[#C8AD7F] group-hover:text-[#F7F8F5] transition-colors" />
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5 editorial-arrow" />
                </MagneticButton>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 border-t border-[#071D25]/12">
            <CinematicReveal className="lg:col-span-7 space-y-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#008F83]">
                Clinical Focus &amp; Subspecialties
              </p>
              <div className="divide-y divide-[#071D25]/12 border-y border-[#071D25]/12">
                {doctorProfile.subspecialties.map((sub, idx) => (
                  <div
                    key={idx}
                    className="py-3.5 flex items-start gap-3 text-[14.5px] text-[#071D25]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#008F83] shrink-0 mt-0.5" />
                    <span>{sub}</span>
                  </div>
                ))}
              </div>
            </CinematicReveal>

            <CinematicReveal delay={0.12} className="lg:col-span-5">
              <div className="bg-[#071D25] text-[#F7F8F5] p-8 border-t-2 border-t-[#C8AD7F] space-y-5 h-full flex flex-col justify-between">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#C8AD7F]">
                  Clinical &amp; Ethical Philosophy
                </p>
                <blockquote className="font-serif italic text-[22px] leading-[1.45] text-[#F7F8F5]">
                  “When patients understand the anatomy of their symptoms and the evidence behind
                  each option, anxiety eases and decisions become clear.”
                </blockquote>
                <div className="pt-4 border-t border-[#F7F8F5]/14 flex items-center justify-between text-[12px] text-[#B7E9DC]/85">
                  <span className="font-semibold text-[#C8AD7F]">— {doctorProfile.name}</span>
                  <span>DM Hepatology, PGIMER</span>
                </div>
              </div>
            </CinematicReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

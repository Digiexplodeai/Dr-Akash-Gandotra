import React from 'react';
import { MEDIA } from '../assets/media';
import { SectionLabel } from '../components/common/MotionPrimitives';
import {
  AnimatedGradient,
  MaskedTextReveal,
  CinematicImageReveal,
  CinematicReveal,
  MagneticButton,
} from '../components/common/LuxuryMotion';
import { Calendar, ArrowRight } from 'lucide-react';

interface ERCPEUSProps {
  onNavigate: (path: string) => void;
}

export const ERCPEUS: React.FC<ERCPEUSProps> = ({ onNavigate }) => {
  return (
    <div className="pt-20 pb-20 bg-[#F7F8F5] text-[#071D25]">
      <section className="bg-[#071D25] text-[#F7F8F5] py-16 sm:py-20 relative overflow-hidden grain-overlay">
        <AnimatedGradient tone="dark" showContours={false} />
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <SectionLabel tone="dark">Biliary &amp; Pancreatic Procedures</SectionLabel>
            <MaskedTextReveal
              as="h1"
              triggerOnScroll={false}
              className="font-heading text-[clamp(2.3rem,4.8vw,4rem)] leading-[1.06] font-bold tracking-[-0.028em]"
            >
              ERCP &amp; Endoscopic{' '}
              <span className="italic text-[#C8AD7F]">Ultrasound (EUS)</span>
            </MaskedTextReveal>
            <p className="text-[15.5px] sm:text-[17px] text-[#B7E9DC]/85 leading-relaxed max-w-[58ch]">
              Minimally invasive interventional endoscopy for bile duct stones, obstructive
              jaundice, strictures, and pancreatic evaluations at Livasa Hospital, Mohali.
            </p>
          </div>
          <div className="lg:col-span-5">
            <CinematicImageReveal className="aspect-[16/10] border border-[#C8AD7F]/25 bg-[#071D25] overflow-hidden">
              <img
                src={MEDIA.biliaryErcpVisual}
                alt="Illustrative biliary and pancreatic endoscopy visual"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </CinematicImageReveal>
          </div>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 pt-12 space-y-8">
        <CinematicReveal>
          <div className="bg-white border border-[#071D25]/12 border-t-2 border-t-[#C8AD7F] p-7 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-[#071D25]/10">
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#008F83]">
                  Therapeutic Biliary Technique
                </p>
                <h2 className="font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold tracking-[-0.028em] text-[#071D25] mt-1">
                  Endoscopic Retrograde Cholangiopancreatography (ERCP)
                </h2>
              </div>
              <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#A68A5C]">
                Fluoroscopy Guided
              </span>
            </div>

            <p className="text-[15px] text-[#3B4C51] leading-relaxed max-w-[74ch]">
              ERCP combines side-viewing flexible endoscopy with real-time fluoroscopy. A fine
              catheter is guided through the duodenum into the ampulla of Vater to access the common
              bile duct and pancreatic duct when therapeutic intervention is indicated.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              {[
                {
                  title: 'Common Bile Duct Stones',
                  desc: 'Sphincterotomy and balloon extraction to clear biliary stones without open surgery.',
                },
                {
                  title: 'Biliary Stent Placement',
                  desc: 'Plastic or metallic stents to bypass strictures and relieve obstructive jaundice.',
                },
                {
                  title: 'Biliary Leak Management',
                  desc: 'Endoscopic stenting to support healing of post-surgical bile duct leaks.',
                },
              ].map((c, idx) => (
                <div key={c.title} className="p-5 bg-[#F7F8F5] border border-[#071D25]/10 space-y-2">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#C8AD7F] tabular-nums">
                    0{idx + 1}
                  </p>
                  <h3 className="font-heading text-[22px] font-bold tracking-[-0.028em] text-[#071D25] leading-snug">
                    {c.title}
                  </h3>
                  <p className="text-[13.5px] text-[#45585F] leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </CinematicReveal>

        <CinematicReveal delay={0.08}>
          <div className="bg-white border border-[#071D25]/12 border-t-2 border-t-[#008F83] p-7 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-[#071D25]/10">
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#008F83]">
                  High-Resolution Acoustic Imaging
                </p>
                <h2 className="font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-bold tracking-[-0.028em] text-[#071D25] mt-1">
                  Endoscopic Ultrasound (EUS &amp; FNA/FNB)
                </h2>
              </div>
              <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#008F83]">
                Targeted Sampling
              </span>
            </div>

            <p className="text-[15px] text-[#3B4C51] leading-relaxed max-w-[74ch]">
              EUS integrates a miniature ultrasound probe at the tip of the endoscope, positioned
              against the stomach or duodenal wall to obtain detailed views of the pancreas, bile
              duct, gallbladder, and adjacent lymph nodes.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              <div className="p-6 bg-[#F7F8F5] border border-[#071D25]/10 space-y-2">
                <h3 className="font-heading text-[22px] font-bold tracking-[-0.028em] text-[#071D25]">
                  EUS-Guided FNA / FNB Sampling
                </h3>
                <p className="text-[13.5px] text-[#45585F] leading-relaxed">
                  Minimally invasive tissue sampling of pancreatic masses, cysts, and lymph nodes
                  under real-time acoustic guidance, helping establish a clear histological diagnosis.
                </p>
              </div>
              <div className="p-6 bg-[#F7F8F5] border border-[#071D25]/10 space-y-2">
                <h3 className="font-heading text-[22px] font-bold tracking-[-0.028em] text-[#071D25]">
                  Pancreatic &amp; Subepithelial Staging
                </h3>
                <p className="text-[13.5px] text-[#45585F] leading-relaxed">
                  Detailed assessment of pancreatic cysts, chronic pancreatitis changes, biliary
                  strictures, and subepithelial GI nodules.
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-[#071D25]/10 flex flex-wrap items-center justify-between gap-4">
              <span className="text-[12.5px] text-[#45585F]">
                Evaluated and performed following specialist OPD review at Livasa Hospital.
              </span>
              <MagneticButton
                onClick={() => onNavigate('/appointment')}
                className="btn-slide-dark inline-flex items-center gap-2.5 bg-[#071D25] text-[#F7F8F5] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] group"
              >
                <Calendar className="w-3.5 h-3.5 text-[#C8AD7F] group-hover:text-[#F7F8F5] transition-colors" />
                <span>Book ERCP / EUS Review</span>
                <ArrowRight className="w-3.5 h-3.5 editorial-arrow" />
              </MagneticButton>
            </div>
          </div>
        </CinematicReveal>
      </section>
    </div>
  );
};

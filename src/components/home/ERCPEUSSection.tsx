import React from 'react';
import { MEDIA } from '../../assets/media';
import { SectionLabel } from '../common/MotionPrimitives';
import { RevealText, MaskedImageReveal, ScrollReveal, InteractiveCard } from '../common/MotionEngine';
import { ArrowRight } from 'lucide-react';

interface ERCPEUSSectionProps {
  onNavigate: (path: string) => void;
}

export const ERCPEUSSection: React.FC<ERCPEUSSectionProps> = ({ onNavigate }) => {
  return (
    <section className="py-24 lg:py-28 bg-[#F7F5EF] text-[#081C2C]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-6">
            <SectionLabel>Therapeutic Endoscopy</SectionLabel>
            <RevealText as="h2" className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] mt-4 font-normal">
              ERCP &amp; Endoscopic Ultrasound{' '}
              <span className="italic text-[#007F80]">for complex care.</span>
            </RevealText>
          </div>
          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <p className="text-[15.5px] text-[#4A5A67] leading-relaxed max-w-[54ch]">
              Specialised minimally invasive modalities combining optical precision and ultrasound
              clarity for bile duct, gallbladder, and pancreatic conditions.
            </p>
          </ScrollReveal>
        </div>

        {/* Optical Precision Banner */}
        <MaskedImageReveal className="rounded-[30px] overflow-hidden border border-[#081C2C]/8 editorial-shadow mb-8 max-h-[340px]">
          <img
            src={MEDIA.biliaryErcpVisual}
            alt="Precision optical glass lenses and brushed brass rings symbolising diagnostic clarity"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </MaskedImageReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <InteractiveCard className="rounded-[28px] bg-white border border-[#081C2C]/8 p-8 sm:p-10 flex flex-col justify-between gap-8 hover:shadow-[0_24px_54px_-24px_rgba(8,28,44,0.18)] transition-shadow">
            <div className="space-y-4 relative z-20">
              <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#C6A674]">
                Biliary &amp; Pancreatic Therapy
              </span>
              <h3 className="font-serif text-[28px] leading-tight text-[#081C2C] font-normal">
                ERCP
              </h3>
              <p className="text-[14.5px] leading-[1.72] text-[#4A5A67]">
                Endoscopic Retrograde Cholangiopancreatography pairs flexible endoscopy with
                fluoroscopy to relieve bile duct or pancreatic duct obstructions without open
                abdominal incisions.
              </p>
              <ul className="space-y-2 text-[14px] text-[#081C2C]/85 pt-2">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#007F80]" />
                  Bile duct stone extraction &amp; drainage
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#007F80]" />
                  Stenting for obstructive jaundice or strictures
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#007F80]" />
                  Multidisciplinary hepatobiliary coordination
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/ercp-eus')}
              className="relative z-20 inline-flex items-center gap-2 text-[14px] font-bold text-[#007F80] hover:text-[#081C2C] transition-colors self-start group"
            >
              Learn about ERCP
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </InteractiveCard>

          <InteractiveCard className="rounded-[28px] mesh-midnight text-[#F7F5EF] border border-[#C6A674]/24 p-8 sm:p-10 flex flex-col justify-between gap-8 editorial-shadow-navy">
            <div className="space-y-4 relative z-20">
              <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#C6A674]">
                Deep-Tissue Precision Imaging
              </span>
              <h3 className="font-serif text-[28px] leading-tight text-[#F7F5EF] font-normal">
                Endoscopic Ultrasound (EUS)
              </h3>
              <p className="text-[14.5px] leading-[1.72] text-[#F7F5EF]/76">
                EUS brings a miniature ultrasound transducer directly against the digestive wall,
                defining the pancreas, bile ducts, and submucosal layers with close-up clarity.
              </p>
              <ul className="space-y-2 text-[14px] text-[#B9E5DF]/90 pt-2">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C6A674]" />
                  Pancreatic cyst &amp; lesion characterisation
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C6A674]" />
                  Targeted tissue sampling (FNA / FNB)
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C6A674]" />
                  Biliary stone &amp; staging evaluation
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/ercp-eus')}
              className="relative z-20 inline-flex items-center gap-2 text-[14px] font-bold text-[#C6A674] hover:text-[#F7F5EF] transition-colors self-start group"
            >
              Learn about EUS
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </InteractiveCard>
        </div>
      </div>
    </section>
  );
};

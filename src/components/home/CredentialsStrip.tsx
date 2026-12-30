import React from 'react';
import { useCMS } from '../../context/CMSContext';
import { StaggerContainer, ChampagneRule } from '../common/MotionEngine';
import { GraduationCap, Award, Building2, Globe2 } from 'lucide-react';

/**
 * Phase 9 Section 02 — Compact Animated Credentials Strip
 * Directly anchors Dr. Akash Gandotra's verified PGIMER qualifications, Livasa Hospital
 * location, and consultation languages beneath the dark keynote hero.
 */
export const CredentialsStrip: React.FC = () => {
  const { doctorProfile, clinicSchedule } = useCMS();
  const hospital = clinicSchedule?.hospitalName || doctorProfile?.hospital || 'Livasa Hospital';
  const room = clinicSchedule?.opdRoom || 'OPD Block, Room No. 20';

  const items = [
    {
      icon: Award,
      eyebrow: 'Super-Specialty',
      value: 'DM Hepatology',
      sub: 'PGIMER Chandigarh',
    },
    {
      icon: GraduationCap,
      eyebrow: 'Academic Foundation',
      value: 'MD Medicine · MBBS',
      sub: 'Evidence-based training',
    },
    {
      icon: Building2,
      eyebrow: 'Primary OPD',
      value: hospital,
      sub: `Sector 71, Mohali · ${room}`,
    },
    {
      icon: Globe2,
      eyebrow: 'Consultation Languages',
      value: 'English · Hindi · Punjabi',
      sub: 'Mon–Fri 9–5 · Sat 9–2',
    },
  ];

  return (
    <section
      aria-label="Verified credentials"
      className="relative bg-[#F7F8F5] text-[#071D25] border-b border-[#071D25]/8"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-8 lg:py-10">
        <StaggerContainer
          stagger={0.08}
          y={20}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.eyebrow}
                data-stagger
                className="flex items-start gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#ECEFE9] text-[#064E47] flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[#071D25] group-hover:text-[#B7E9DC]">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#008F83]">
                    {item.eyebrow}
                  </p>
                  <p className="font-heading font-bold text-[15.5px] text-[#071D25] tracking-[-0.02em] leading-snug mt-0.5">
                    {item.value}
                  </p>
                  <p className="text-[12.5px] text-[#45585F] mt-0.5">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </StaggerContainer>
        <ChampagneRule className="mt-8 opacity-45" />
      </div>
    </section>
  );
};

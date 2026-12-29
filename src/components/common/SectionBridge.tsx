import React from 'react';
import { ChampagneRule } from './MotionEngine';

export type BridgeVariant =
  | 'horizon-glow'
  | 'diagonal-blade'
  | 'diagonal-blade-reverse'
  | 'obsidian-fade'
  | 'aperture-reveal'
  | 'stepped-linen'
  | 'hairline-axis'
  | 'navy-to-midnight'
  | 'ivory-to-navy'
  | 'navy-to-ivory';

interface SectionBridgeProps {
  variant: BridgeVariant;
}

/**
 * Phase 7 architectural editorial boundaries:
 * Clean razor-sharp transitions, subtle champagne hairline traces, zero wavy curves or blurry bands.
 */
export const SectionBridge: React.FC<SectionBridgeProps> = ({ variant }) => {
  switch (variant) {
    case 'horizon-glow':
    case 'ivory-to-navy':
      return (
        <div aria-hidden="true" className="relative h-px bg-[#071D25]/10">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#008F83]/60 to-transparent" />
        </div>
      );

    case 'diagonal-blade':
    case 'navy-to-ivory':
    case 'diagonal-blade-reverse':
    case 'obsidian-fade':
      return (
        <div aria-hidden="true" className="relative h-px bg-[#B7E9DC]/22 flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-[#008F83]" />
        </div>
      );

    case 'aperture-reveal':
    case 'navy-to-midnight':
      return (
        <div aria-hidden="true" className="relative h-px bg-[#071D25]/10">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14">
            <ChampagneRule className="opacity-70" />
          </div>
        </div>
      );

    case 'stepped-linen':
      return <div aria-hidden="true" className="relative h-px bg-[#071D25]/8" />;

    case 'hairline-axis':
    default:
      return (
        <div aria-hidden="true" className="bg-[#F7F8F5] px-5 sm:px-8 lg:px-14">
          <div className="max-w-[1400px] mx-auto">
            <ChampagneRule />
          </div>
        </div>
      );
  }
};

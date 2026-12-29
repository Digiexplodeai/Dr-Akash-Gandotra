import React from 'react';
import { motion } from 'motion/react';
import { LUXURY_EASE } from './MotionPrimitives';
import {
  MaskedTextReveal,
  SplitTextReveal,
  CinematicImageReveal,
  CinematicImageMask,
  ScrollReveal,
  ScrollParallax,
  ScrollLinkedTransform,
  DrawSVGPath,
  MagneticButton,
  MagneticCTA,
  SpotlightCard,
  AnimatedContour,
  AnimatedAccordion,
  PageTransition,
  ChampagneRule,
  AnimatedCounter,
  StaggerContainer,
} from './MotionEngine';
import { AnimatedGradient, AtmosphericBackdrop } from './AtmosphericBackdrop';
import { SectionBridge, BridgeVariant } from './SectionBridge';

export {
  MaskedTextReveal,
  SplitTextReveal,
  CinematicImageReveal,
  CinematicImageMask,
  ScrollParallax,
  ScrollLinkedTransform,
  AnimatedGradient,
  AtmosphericBackdrop,
  DrawSVGPath,
  MagneticButton,
  MagneticCTA,
  SpotlightCard,
  AnimatedAccordion,
  PageTransition,
  AnimatedContour,
  ChampagneRule,
  AnimatedCounter,
  StaggerContainer,
  AtmosphericBackdrop as AmbientLight,
  ScrollReveal as CinematicReveal,
  MaskedTextReveal as MaskedHeading,
  AnimatedGradient as AuroraBackground,
  ScrollParallax as ParallaxImage,
  DrawSVGPath as AnimatedSVGPath,
  SpotlightCard as EditorialCard,
  CinematicImageReveal as MaskedImageReveal,
};

interface SectionTransitionProps {
  variant: BridgeVariant;
}

export const SectionTransition: React.FC<SectionTransitionProps> = ({ variant }) => (
  <SectionBridge variant={variant} />
);

export interface TabOption {
  id: string;
  label: string;
  shortLabel?: string;
}

interface SharedLayoutTabsProps {
  tabs: TabOption[];
  activeId: string;
  onChange: (id: string) => void;
  layoutId: string;
  tone?: 'light' | 'dark';
  ariaLabel?: string;
  className?: string;
}

/**
 * Keyboard-accessible shared-layout tab bar with crisp Champagne Gold active indicator.
 */
export const SharedLayoutTabs: React.FC<SharedLayoutTabsProps> = ({
  tabs,
  activeId,
  onChange,
  layoutId,
  tone = 'dark',
  ariaLabel = 'Section tabs',
  className = '',
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = tabs.findIndex((t) => t.id === activeId);
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onChange(tabs[(idx + 1) % tabs.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onChange(tabs[(idx - 1 + tabs.length) % tabs.length].id);
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className={`flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar border-b ${
        tone === 'dark' ? 'border-[#F7F8F5]/16' : 'border-[#071D25]/12'
      } ${className}`}
    >
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={`relative pb-3 text-[13px] font-semibold tracking-[0.01em] whitespace-nowrap transition-colors shrink-0 ${
              tone === 'dark'
                ? active
                  ? 'text-[#F7F8F5]'
                  : 'text-[#B7E9DC]/75 hover:text-[#F7F8F5]'
                : active
                ? 'text-[#071D25]'
                : 'text-[#45585F] hover:text-[#071D25]'
            }`}
          >
            {tab.shortLabel ? (
              <>
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
              </>
            ) : (
              tab.label
            )}
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ duration: 0.34, ease: LUXURY_EASE }}
                className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#008F83] to-[#C8AD7F]"
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

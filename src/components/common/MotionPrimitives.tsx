import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Hairline scroll progress bar resting flush along the top viewport edge.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-gradient-to-r from-[#008F83] via-[#B7E9DC] to-[#C8AD7F] pointer-events-none"
    />
  );
};

interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Smooth compositor-only reveal anchored to viewport entry.
 */
export const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  delay = 0,
  y = 22,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface MaskedImageProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Soft editorial image unveil using scale + opacity (no jarring layout shifts).
 */
export const MaskedImage: React.FC<MaskedImageProps> = ({
  children,
  delay = 0.08,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.035 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
      className={`overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface SectionLabelProps {
  children: React.ReactNode;
  tone?: 'light' | 'dark';
  index?: string;
  className?: string;
}

/**
 * Unboxed typographic section kicker (zero-pill discipline).
 */
export const SectionLabel: React.FC<SectionLabelProps> = ({
  children,
  tone = 'light',
  index,
  className = '',
}) => {
  const lineColor = tone === 'dark' ? 'bg-[#B7E9DC]' : 'bg-[#008F83]';
  const textColor = tone === 'dark' ? 'text-[#B7E9DC]' : 'text-[#008F83]';
  const indexColor = tone === 'dark' ? 'text-[#C8AD7F]/85' : 'text-[#071D25]/45';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <span className={`w-7 h-px ${lineColor} shrink-0`} aria-hidden="true" />
      {index && (
        <span className={`text-[11px] font-semibold tracking-[0.2em] uppercase tabular-nums ${indexColor}`}>
          {index}
        </span>
      )}
      <span className={`text-[11px] font-bold tracking-[0.22em] uppercase ${textColor}`}>
        {children}
      </span>
    </div>
  );
};

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  fallbackClassName?: string;
}

/**
 * Resilient image component enforcing referrerPolicy="no-referrer", lazy loading,
 * and automatic graceful fallback so zero broken image icons ever appear.
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  fallbackSrc,
  className = '',
  loading = 'lazy',
  ...rest
}) => {
  const [failed, setFailed] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  const effectiveSrc = !failed && src ? src : !fallbackFailed ? fallbackSrc : undefined;

  if (!effectiveSrc) {
    return (
      <div
        role="img"
        aria-label={alt || 'Medical visual'}
        className={`bg-gradient-to-br from-[#071D25] via-[#064E47] to-[#008F83] flex items-center justify-center ${className}`}
      >
        <span className="font-heading font-semibold text-[#B7E9DC]/80 text-sm tracking-tight px-4 text-center">
          {alt || 'Dr. Akash Gandotra'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => {
        if (!failed && fallbackSrc && src !== fallbackSrc) {
          setFailed(true);
        } else {
          setFallbackFailed(true);
        }
      }}
      className={className}
      {...rest}
    />
  );
};

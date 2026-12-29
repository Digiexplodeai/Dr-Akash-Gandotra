import React, { useEffect, useRef, useState } from 'react';

interface AnimatedGradientProps {
  tone?: 'dark' | 'light';
  showContours?: boolean;
  className?: string;
}

/**
 * Reusable AnimatedGradient / AtmosphericBackdrop system.
 * Uses GPU-composited slow-evolving aurora gradients, ambient lighting,
 * subtle animated contour lines, and automatically pauses animations
 * whenever outside the viewport to preserve 60 FPS and battery life.
 */
export const AnimatedGradient: React.FC<AnimatedGradientProps> = ({
  tone = 'dark',
  showContours = true,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { rootMargin: '120px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const playStateStyle: React.CSSProperties = {
    animationPlayState: inView ? 'running' : 'paused',
  };

  if (tone === 'light') {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          style={playStateStyle}
          className="animate-mesh-slow absolute -top-[18%] right-[-8%] w-[64vw] max-w-[820px] aspect-square rounded-full bg-[#B7E9DC]/50 blur-[120px]"
        />
        <div
          style={playStateStyle}
          className="animate-mesh-reverse absolute -bottom-[20%] left-[-8%] w-[56vw] max-w-[700px] aspect-square rounded-full bg-[#C8AD7F]/20 blur-[110px]"
        />
        {showContours && (
          <svg
            viewBox="0 0 1200 720"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full opacity-[0.22]"
          >
            <path
              d="M-40 480 C220 340, 420 560, 720 390 C960 250, 1080 340, 1260 200"
              stroke="#008F83"
              strokeWidth="1"
            />
            <path
              d="M-40 525 C240 385, 450 605, 750 435 C980 300, 1100 385, 1260 250"
              stroke="#C8AD7F"
              strokeWidth="0.85"
              strokeDasharray="3 8"
            />
          </svg>
        )}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        style={playStateStyle}
        className="animate-mesh-slow absolute -top-[20%] right-[-8%] w-[66vw] max-w-[840px] aspect-square rounded-full bg-[#008F83]/34 blur-[135px]"
      />
      <div
        style={playStateStyle}
        className="animate-mesh-reverse absolute -bottom-[22%] left-[-8%] w-[56vw] max-w-[700px] aspect-square rounded-full bg-[#C8AD7F]/14 blur-[125px]"
      />
      <div
        style={playStateStyle}
        className="animate-mesh-slow absolute top-[24%] left-[30%] w-[44vw] max-w-[540px] aspect-square rounded-full bg-[#064E47]/72 blur-[110px]"
      />
      {showContours && (
        <svg
          viewBox="0 0 1200 720"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full opacity-[0.22]"
        >
          <path
            d="M-60 240 C260 360, 440 120, 780 280 C1020 390, 1120 260, 1280 360"
            stroke="#B7E9DC"
            strokeWidth="0.95"
          />
          <path
            d="M-60 292 C280 412, 470 177, 810 332 C1040 437, 1140 317, 1280 417"
            stroke="#C8AD7F"
            strokeWidth="0.8"
            strokeDasharray="4 9"
          />
        </svg>
      )}
    </div>
  );
};

export const AtmosphericBackdrop = AnimatedGradient;
export const AuroraBackground = AnimatedGradient;

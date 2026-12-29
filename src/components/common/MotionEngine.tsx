import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { LUXURY_EASE } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const GSAP_EASE = 'power4.out';
export const GSAP_EASE_EXPO = 'expo.out';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 1024;
}

/* -------------------------------------------------------------------------- */
/* Centralized ScrollTrigger Refresh Utility                                  */
/* -------------------------------------------------------------------------- */
let refreshTimer: number | null = null;

export function scheduleScrollTriggerRefresh(delay = 80): void {
  if (typeof window === 'undefined') return;
  if (refreshTimer) window.clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => {
    ScrollTrigger.refresh();
  }, delay);
}

/**
 * Keeps ScrollTrigger geometry accurate after web-font loading, window load,
 * lazy-loaded sections mounting, images decoding, and route transitions.
 */
export function useScrollTriggerLifecycle(routeKey: string): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleRefreshEvent = () => scheduleScrollTriggerRefresh(60);
    window.addEventListener('app:scrolltrigger-refresh', handleRefreshEvent);
    window.addEventListener('load', handleRefreshEvent);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => scheduleScrollTriggerRefresh(60));
    }

    const mainEl = document.querySelector('main');
    let observer: ResizeObserver | null = null;
    if (mainEl && typeof ResizeObserver !== 'undefined') {
      let lastHeight = mainEl.getBoundingClientRect().height;
      observer = new ResizeObserver((entries) => {
        const nextHeight = entries[0]?.contentRect.height ?? lastHeight;
        if (Math.abs(nextHeight - lastHeight) > 40) {
          lastHeight = nextHeight;
          scheduleScrollTriggerRefresh(120);
        }
      });
      observer.observe(mainEl);
    }

    scheduleScrollTriggerRefresh(140);

    return () => {
      window.removeEventListener('app:scrolltrigger-refresh', handleRefreshEvent);
      window.removeEventListener('load', handleRefreshEvent);
      observer?.disconnect();
    };
  }, [routeKey]);
}

/* -------------------------------------------------------------------------- */
/* MaskedTextReveal (alias SplitTextReveal) — Clipped editorial heading entry */
/* -------------------------------------------------------------------------- */
interface MaskedTextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: 'div' | 'h1' | 'h2' | 'h3' | 'p';
  triggerOnScroll?: boolean;
}

export const MaskedTextReveal: React.FC<MaskedTextRevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 46,
  as: Tag = 'div',
  triggerOnScroll = true,
}) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    if (prefersReducedMotion()) {
      gsap.set(inner, { y: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const vars: gsap.TweenVars = {
        y: 0,
        opacity: 1,
        duration: 0.92,
        delay,
        ease: GSAP_EASE_EXPO,
        clearProps: 'transform',
      };
      if (triggerOnScroll) {
        vars.scrollTrigger = {
          trigger: outer,
          start: 'top 84%',
          once: true,
        };
      }
      gsap.fromTo(inner, { y, opacity: 0 }, vars);
    }, outer);

    return () => ctx.revert();
  }, [delay, y, triggerOnScroll]);

  return (
    <Tag ref={outerRef as React.RefObject<never>} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </Tag>
  );
};

export const SplitTextReveal = MaskedTextReveal;
export const RevealText = MaskedTextReveal;

/* -------------------------------------------------------------------------- */
/* CinematicImageReveal (alias CinematicImageMask) — Directional mask + zoom  */
/* -------------------------------------------------------------------------- */
interface CinematicImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}

export const CinematicImageReveal: React.FC<CinematicImageRevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      gsap.set(el, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 });
      return;
    }

    const fromClip =
      direction === 'left'
        ? 'inset(0% 100% 0% 0%)'
        : direction === 'right'
        ? 'inset(0% 0% 0% 100%)'
        : 'inset(26% 0% 0% 0%)';

    const ctx = gsap.context(() => {
      const img = el.querySelector('img');
      const tl = gsap.timeline({
        delay,
        scrollTrigger: { trigger: el, start: 'top 82%', once: true },
      });

      tl.fromTo(
        el,
        { clipPath: fromClip, opacity: 0.45 },
        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.05, ease: GSAP_EASE_EXPO }
      );
      if (img) {
        tl.fromTo(
          img,
          { scale: 1.1 },
          { scale: 1, duration: 1.25, ease: GSAP_EASE },
          0
        );
      }
    }, el);

    return () => ctx.revert();
  }, [delay, direction]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
};

export const CinematicImageMask = CinematicImageReveal;
export const MaskedImageReveal = CinematicImageReveal;

/* -------------------------------------------------------------------------- */
/* ScrollReveal — Noticeable editorial entry via GSAP ScrollTrigger           */
/* -------------------------------------------------------------------------- */
interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  x?: number;
  y?: number;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  x = 0,
  y = 32,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      gsap.set(el, { opacity: 1, x: 0, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, x, y },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.85,
          delay,
          ease: GSAP_EASE_EXPO,
          clearProps: 'transform',
          scrollTrigger: { trigger: el, start: 'top 84%', once: true },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, x, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* ScrollParallax (alias ScrollLinkedTransform) — Desktop GPU scroll drift    */
/* -------------------------------------------------------------------------- */
interface ScrollParallaxProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

export const ScrollParallax: React.FC<ScrollParallaxProps> = ({
  children,
  className = '',
  speed = 10,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !isFinePointer()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -speed / 2 },
        {
          yPercent: speed / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.55,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
};

export const ScrollLinkedTransform = ScrollParallax;
export const ParallaxSection = ScrollParallax;

/* -------------------------------------------------------------------------- */
/* MagneticButton (alias MagneticCTA) — Subtle desktop cursor pull + spring   */
/* -------------------------------------------------------------------------- */
interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  strength = 0.22,
  onClick,
  onMouseMove,
  onMouseLeave,
  ...rest
}) => {
  const ref = useRef<HTMLButtonElement | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (!isFinePointer() || prefersReducedMotion() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    gsap.to(ref.current, {
      x: Math.max(-11, Math.min(11, relX * strength)),
      y: Math.max(-8, Math.min(8, relY * strength)),
      duration: 0.28,
      ease: 'power2.out',
    });
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: 'elastic.out(1, 0.55)',
    });
  };

  return (
    <button
      ref={ref}
      type={rest.type || 'button'}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={`active:scale-[0.98] ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export const MagneticCTA = MagneticButton;

/* -------------------------------------------------------------------------- */
/* SpotlightCard — Cursor spotlight sheen & subtle perspective response       */
/* -------------------------------------------------------------------------- */
interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  onClick,
  ariaLabel,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [sheen, setSheen] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer() || prefersReducedMotion() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 3.8;
    const rotateX = (0.5 - py) * 3.8;

    gsap.to(cardRef.current, {
      rotateX,
      rotateY,
      transformPerspective: 1000,
      duration: 0.3,
      ease: 'power2.out',
    });
    setSheen({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, duration: 0.45, ease: 'power3.out' });
    setSheen((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`relative will-change-transform ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(400px circle at ${sheen.x}% ${sheen.y}%, rgba(0,143,131,0.16), transparent 60%)`,
          opacity: sheen.active ? 1 : 0,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 hidden lg:block z-10"
      />
      {children}
    </div>
  );
};

export const InteractiveCard = SpotlightCard;

/* -------------------------------------------------------------------------- */
/* DrawSVGPath — Progressive SVG stroke draw via ScrollTrigger                */
/* -------------------------------------------------------------------------- */
interface DrawSVGPathProps {
  d: string;
  stroke?: string;
  strokeWidth?: number;
  className?: string;
  viewBox?: string;
}

export const DrawSVGPath: React.FC<DrawSVGPathProps> = ({
  d,
  stroke = '#C8AD7F',
  strokeWidth = 1.4,
  className = 'w-full h-auto',
  viewBox = '0 0 1200 24',
}) => {
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path || prefersReducedMotion()) return;

    const length = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 0;
    if (!length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        path,
        { strokeDasharray: length, strokeDashoffset: length },
        {
          strokeDashoffset: 0,
          duration: 1.35,
          ease: GSAP_EASE_EXPO,
          scrollTrigger: { trigger: path, start: 'top 84%', once: true },
        }
      );
    }, path);

    return () => ctx.revert();
  }, [d]);

  return (
    <svg viewBox={viewBox} fill="none" className={className} aria-hidden="true">
      <path ref={pathRef} d={d} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
};

export const AnimatedPath = DrawSVGPath;
export const AnimatedContour = DrawSVGPath;

/* -------------------------------------------------------------------------- */
/* AnimatedAccordion — Accessible Motion height/opacity accordion item        */
/* -------------------------------------------------------------------------- */
interface AnimatedAccordionProps {
  isOpen: boolean;
  onToggle: () => void;
  title: React.ReactNode;
  eyebrow?: React.ReactNode;
  children: React.ReactNode;
  tone?: 'dark' | 'light';
  className?: string;
}

export const AnimatedAccordion: React.FC<AnimatedAccordionProps> = ({
  isOpen,
  onToggle,
  title,
  eyebrow,
  children,
  tone = 'dark',
  className = '',
}) => {
  return (
    <div className={className}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`w-full text-left py-4 transition-opacity duration-300 group ${
          isOpen ? 'opacity-100' : 'opacity-72 hover:opacity-100'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            {eyebrow}
            <div
              className={`font-heading text-[18px] mt-1 font-semibold leading-snug tracking-[-0.015em] ${
                tone === 'dark' ? 'text-[#F7F8F5]' : 'text-[#071D25]'
              }`}
            >
              {title}
            </div>
          </div>
          <ChevronDown
            className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
              tone === 'dark' ? 'text-[#B7E9DC]' : 'text-[#008F83]'
            } ${isOpen ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.34, ease: LUXURY_EASE }}
            className="overflow-hidden"
          >
            <div className="pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* PageTransition — Crisp editorial route curtain syncing ScrollTrigger       */
/* -------------------------------------------------------------------------- */
interface PageTransitionProps {
  routeKey: string;
  children: React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ routeKey, children }) => {
  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
        scheduleScrollTriggerRefresh(100);
      }}
    >
      <motion.div
        key={routeKey}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.32, ease: LUXURY_EASE }}
        onAnimationComplete={() => scheduleScrollTriggerRefresh(60)}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

/* -------------------------------------------------------------------------- */
/* AnimatedCounter — Tabular numeric scroll-triggered reveal                  */
/* -------------------------------------------------------------------------- */
interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  padZero?: boolean;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  suffix = '',
  prefix = '',
  padZero = false,
  className = '',
}) => {
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.textContent = `${prefix}${padZero ? String(value).padStart(2, '0') : value}${suffix}`;
      return;
    }

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: value,
        duration: 0.95,
        ease: GSAP_EASE,
        scrollTrigger: { trigger: el, start: 'top 84%', once: true },
        onUpdate: () => {
          const rounded = Math.round(obj.val);
          el.textContent = `${prefix}${padZero ? String(rounded).padStart(2, '0') : rounded}${suffix}`;
        },
      });
    }, el);

    return () => ctx.revert();
  }, [value, prefix, suffix, padZero]);

  return (
    <span ref={spanRef} className={`tabular-nums ${className}`}>
      {prefix}
      {padZero ? String(value).padStart(2, '0') : value}
      {suffix}
    </span>
  );
};

/* -------------------------------------------------------------------------- */
/* ChampagneRule — Architectural hairline rule drawing across on scroll       */
/* -------------------------------------------------------------------------- */
export const ChampagneRule: React.FC<{ className?: string; delay?: number }> = ({
  className = '',
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      gsap.set(el, { scaleX: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0, transformOrigin: '0% 50%' },
        {
          scaleX: 1,
          duration: 1.15,
          delay,
          ease: GSAP_EASE_EXPO,
          scrollTrigger: { trigger: el, start: 'top 84%', once: true },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`h-px bg-gradient-to-r from-[#008F83]/80 via-[#C8AD7F]/65 to-transparent ${className}`}
    />
  );
};

/* -------------------------------------------------------------------------- */
/* StaggerContainer — Coordinated GSAP ScrollTrigger child reveal             */
/* -------------------------------------------------------------------------- */
interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  selector?: string;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  className = '',
  stagger = 0.09,
  y = 28,
  selector = '[data-stagger]',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll(selector);
      if (targets.length === 0) return;
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger,
          ease: GSAP_EASE_EXPO,
          clearProps: 'transform',
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [stagger, y, selector]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCMS } from '../../context/CMSContext';
import { DOCTOR_PORTRAIT_CUTOUT_PNG } from '../../assets/media';
import { MagneticButton } from '../common/LuxuryMotion';
import { ArrowRight, Calendar, ShieldCheck, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onNavigate: (path: string) => void;
}

/**
 * 3D Recessed Architectural Arch Studio Hero (#04171D Deep Midnight)
 *
 * Pure photographic studio depth behind Dr. Akash Gandotra:
 *   - Softly illuminated 3D matte-emerald recessed architectural arch
 *     (visible through material tonal differences & indirect shadows, zero outlines)
 *   - Multiple independent GSAP-animated lighting layers (8–14s seamless cycles)
 *   - Desktop pointer-responsive parallax (quickTo): arch ±12px, lighting ±24px, cred ±6px
 *   - Zero golden lines, wireframes, glass ribbons, or decorative curves
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { doctorProfile, clinicSchedule, siteSettings } = useCMS();
  const imageSlots = ((siteSettings as any)?.imageSlots || {}) as Record<string, string>;
  const heroDoctorSrc = imageSlots['homepage.hero.doctor'] || DOCTOR_PORTRAIT_CUTOUT_PNG;
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(true);

  // ScrollTrigger parallax wrappers
  const bgScrollRef = useRef<HTMLDivElement | null>(null);
  const archScrollRef = useRef<HTMLDivElement | null>(null);
  const lightingScrollRef = useRef<HTMLDivElement | null>(null);
  const portraitScrollRef = useRef<HTMLDivElement | null>(null);
  const copyScrollRef = useRef<HTMLDivElement | null>(null);

  // Desktop pointer parallax wrappers (GSAP quickTo)
  const archPointerRef = useRef<HTMLDivElement | null>(null);
  const lightingPointerRef = useRef<HTMLDivElement | null>(null);
  const credPointerRef = useRef<HTMLDivElement | null>(null);

  // GSAP continuous ambient animation targets
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const archGlowRef = useRef<HTMLDivElement | null>(null);
  const volumetricRef = useRef<HTMLDivElement | null>(null);
  const archBodyRef = useRef<HTMLDivElement | null>(null);

  // Entrance timeline wrappers
  const spotlightIntroRef = useRef<HTMLDivElement | null>(null);
  const portraitMaskRef = useRef<HTMLDivElement | null>(null);
  const portraitImgRef = useRef<HTMLImageElement | null>(null);

  const quickRefs = useRef<{
    archX?: gsap.QuickToFunc;
    archY?: gsap.QuickToFunc;
    lightX?: gsap.QuickToFunc;
    lightY?: gsap.QuickToFunc;
    credX?: gsap.QuickToFunc;
    credY?: gsap.QuickToFunc;
  }>({});

  const doctorName = doctorProfile?.name || 'Dr. Akash Gandotra';
  const qualifications =
    doctorProfile?.qualifications || 'MBBS, MD Medicine, DM Hepatology (PGIMER)';
  const hospital = clinicSchedule?.hospitalName || doctorProfile?.hospital || 'Livasa Hospital';
  const room = clinicSchedule?.opdRoom || 'OPD Block, Room No. 20';

  // Pause continuous ambient motion when hero leaves the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { rootMargin: '80px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // GSAP Master Entrance + Continuous 8–14s Ambient Loops + ScrollTrigger + quickTo Parallax
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { overwrite: 'auto' } });

      // Background illumination gradually expands
      tl.fromTo(
        spotlightIntroRef.current,
        { opacity: 0.25, scale: 0.88 },
        { opacity: 1, scale: 1, duration: 1.25, ease: 'expo.out' },
        0
      );

      // Doctor portrait reveals through a smooth directional mask
      tl.fromTo(
        portraitMaskRef.current,
        { clipPath: 'inset(0% 0% 0% 12%)', x: 28, opacity: 0 },
        { clipPath: 'inset(0% 0% 0% 0%)', x: 0, opacity: 1, duration: 1.15, ease: 'expo.out' },
        0.1
      );
      tl.fromTo(
        portraitImgRef.current,
        { scale: 1.035 },
        { scale: 1, duration: 1.2, ease: 'expo.out' },
        0.1
      );

      // Eyebrow & headline line-by-line mask reveal
      tl.fromTo(
        '[data-studio-eyebrow]',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power4.out' },
        0.16
      );
      tl.fromTo(
        '[data-studio-line]',
        { y: '110%', opacity: 0 },
        { y: '0%', opacity: 1, duration: 0.85, stagger: 0.12, ease: 'expo.out' },
        0.22
      );

      // Supporting text enters with controlled movement
      tl.fromTo(
        '[data-studio-desc]',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, ease: 'power4.out' },
        0.5
      );

      // CTA buttons reveal sequentially
      tl.fromTo(
        '[data-studio-cta]',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: 'power4.out' },
        0.65
      );

      // Credentials panel settles into position
      tl.fromTo(
        '[data-studio-cred]',
        { y: 20, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'expo.out' },
        0.8
      );

      // ------------------------------------------------------------------
      // Continuous 8–14s GSAP Ambient Lighting Cycles (doctor stays stable)
      // ------------------------------------------------------------------
      if (spotlightRef.current) {
        gsap.to(spotlightRef.current, {
          x: -28,
          y: 18,
          scale: 1.1,
          opacity: 0.95,
          duration: 10,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (archGlowRef.current) {
        gsap.to(archGlowRef.current, {
          opacity: 0.92,
          scale: 1.05,
          duration: 12,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (volumetricRef.current) {
        gsap.to(volumetricRef.current, {
          x: 22,
          y: -14,
          opacity: 0.78,
          duration: 14,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (archBodyRef.current) {
        gsap.to(archBodyRef.current, {
          y: -6,
          duration: 9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Desktop-only ScrollTrigger depth parallax + quickTo pointer parallax
      const finePointer = window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 1024;
      if (finePointer) {
        gsap.to(bgScrollRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.6 },
        });
        gsap.to(archScrollRef.current, {
          yPercent: 7,
          scale: 1.03,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.6 },
        });
        gsap.to(lightingScrollRef.current, {
          yPercent: 14,
          opacity: 0.55,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.6 },
        });
        gsap.to(portraitScrollRef.current, {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.6 },
        });
        gsap.to(copyScrollRef.current, {
          yPercent: -8,
          opacity: 0.48,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.6 },
        });

        const cfg = { duration: 0.85, ease: 'power3.out' };
        quickRefs.current = {
          archX: archPointerRef.current ? gsap.quickTo(archPointerRef.current, 'x', cfg) : undefined,
          archY: archPointerRef.current ? gsap.quickTo(archPointerRef.current, 'y', cfg) : undefined,
          lightX: lightingPointerRef.current ? gsap.quickTo(lightingPointerRef.current, 'x', cfg) : undefined,
          lightY: lightingPointerRef.current ? gsap.quickTo(lightingPointerRef.current, 'y', cfg) : undefined,
          credX: credPointerRef.current ? gsap.quickTo(credPointerRef.current, 'x', cfg) : undefined,
          credY: credPointerRef.current ? gsap.quickTo(credPointerRef.current, 'y', cfg) : undefined,
        };
      }
    }, section);

    return () => {
      quickRefs.current = {};
      ctx.revert();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || window.innerWidth < 1024) return;
    const q = quickRefs.current;
    if (!q.archX) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    // Clamped parallax: arch ±12px, lighting ±24px, credentials ±6px
    q.archX?.(nx * 24);
    q.archY?.(ny * 18);
    q.lightX?.(nx * 48);
    q.lightY?.(ny * 38);
    q.credX?.(nx * -12);
    q.credY?.(ny * -8);
  };

  const handlePointerLeave = () => {
    const q = quickRefs.current;
    q.archX?.(0);
    q.archY?.(0);
    q.lightX?.(0);
    q.lightY?.(0);
    q.credX?.(0);
    q.credY?.(0);
  };

  return (
    <section
      ref={sectionRef}
      data-hero-paused={inView ? 'false' : 'true'}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={`${doctorName} — Advanced Medicine`}
      className="relative w-full min-h-[100svh] lg:min-h-[700px] lg:h-[91vh] lg:max-h-[940px] flex flex-col justify-between bg-[#04171D] text-[#F7F8F5] overflow-hidden pt-[84px] lg:pt-[72px]"
    >
      {/* ------------------------------------------------------------------ */}
      {/* LAYER 1: Deep Midnight Studio Base & Tonal Foundation              */}
      {/* ------------------------------------------------------------------ */}
      <div
        ref={bgScrollRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none will-change-transform"
        style={{
          background:
            'radial-gradient(ellipse 85% 95% at 72% 46%, #063B36 0%, #052527 42%, #04171D 84%)',
        }}
      />

      {/* ------------------------------------------------------------------ */}
      {/* LAYER 2: 3D Recessed Architectural Arch (Matte Emerald Depth)      */}
      {/* ------------------------------------------------------------------ */}
      <div
        ref={archScrollRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none will-change-transform z-[1]"
      >
        <div ref={archPointerRef} className="w-full h-full will-change-transform">
          <div
            ref={archBodyRef}
            className="absolute right-[-6%] sm:right-[2%] lg:right-[5%] bottom-[-4%] w-[92vw] sm:w-[68vw] lg:w-[44vw] max-w-[680px] h-[62%] sm:h-[70%] lg:h-[90%] rounded-t-[999px] will-change-transform"
            style={{
              background:
                'linear-gradient(168deg, rgba(18,102,91,0.42) 0%, rgba(6,59,54,0.88) 38%, rgba(4,23,29,0.96) 92%)',
              boxShadow:
                'inset 0 28px 64px rgba(183,233,220,0.1), inset 24px 0 48px rgba(4,23,29,0.55), inset -24px 0 54px rgba(4,23,29,0.65), 0 -18px 80px rgba(18,102,91,0.22)',
            }}
          >
            {/* Inner recessed niche creating realistic 3D architectural depth */}
            <div
              className="absolute inset-x-[6%] top-[6%] bottom-0 rounded-t-[999px]"
              style={{
                background:
                  'radial-gradient(ellipse 90% 78% at 50% 34%, rgba(57,143,128,0.34) 0%, rgba(18,102,91,0.26) 42%, rgba(6,59,54,0.55) 74%, rgba(4,23,29,0.92) 100%)',
                boxShadow:
                  'inset 0 24px 52px rgba(4,23,29,0.58), inset 16px 0 36px rgba(4,23,29,0.42), inset -16px 0 36px rgba(4,23,29,0.42)',
              }}
            />
            {/* Indirect ambient glow washing the top of the recessed niche */}
            <div
              ref={archGlowRef}
              className="absolute inset-x-[10%] top-[4%] h-[42%] rounded-t-[999px] opacity-70 will-change-transform"
              style={{
                background:
                  'radial-gradient(ellipse 75% 65% at 50% 18%, rgba(183,233,220,0.18) 0%, rgba(57,143,128,0.16) 45%, transparent 78%)',
              }}
            />
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* LAYER 3: Cinematic Volumetric & Diffused Studio Lighting           */}
      {/* ------------------------------------------------------------------ */}
      <div
        ref={lightingScrollRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none will-change-transform z-[2]"
      >
        <div ref={lightingPointerRef} className="w-full h-full will-change-transform">
          <div ref={spotlightIntroRef} className="relative w-full h-full will-change-transform">
            {/* Large diffused emerald spotlight behind the doctor */}
            <div
              ref={spotlightRef}
              className="absolute right-[-6%] sm:right-[0%] lg:right-[6%] top-[2%] w-[94vw] sm:w-[68vw] lg:w-[46vw] max-w-[740px] aspect-square rounded-full opacity-75 will-change-transform"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(183,233,220,0.16) 0%, rgba(57,143,128,0.28) 28%, rgba(18,102,91,0.22) 52%, transparent 74%)',
              }}
            />
            {/* Subtle drifting volumetric studio beam */}
            <div
              ref={volumetricRef}
              className="absolute right-[4%] top-[-14%] w-[60vw] lg:w-[42vw] h-[110%] opacity-55 will-change-transform"
              style={{
                background:
                  'radial-gradient(ellipse 52% 68% at 56% 32%, rgba(57,143,128,0.2) 0%, rgba(18,102,91,0.08) 52%, transparent 78%)',
              }}
            />
          </div>
        </div>
        {/* Clean dark midnight framing on left typography column */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #04171D 0%, rgba(4,23,29,0.92) 32%, rgba(4,23,29,0.26) 56%, transparent 82%)',
          }}
        />
        {/* Top & bottom seamless studio vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(4,23,29,0.45) 0%, transparent 16%, transparent 84%, #04171D 100%)',
          }}
        />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* FOREGROUND: Balanced ~55:45 Text-to-Portrait Studio Composition    */}
      {/* ------------------------------------------------------------------ */}
      <div className="max-w-[1480px] w-full mx-auto px-5 sm:px-8 lg:px-14 flex-1 grid grid-cols-1 lg:grid-cols-12 items-end gap-4 lg:gap-2 relative z-10">
        {/* LEFT COLUMN (~55% / 7 cols): Clean Editorial Typography & CTAs */}
        <div
          ref={copyScrollRef}
          className="lg:col-span-7 self-center py-6 sm:py-8 lg:py-12 lg:pr-12 space-y-6 will-change-transform z-20"
        >
          {/* Eyebrow */}
          <div
            data-studio-eyebrow
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#B7E9DC]"
          >
            <span>{doctorName}</span>
            <span className="opacity-45" aria-hidden="true">·</span>
            <span className="text-[#F7F8F5]/75">{hospital}, Mohali</span>
          </div>

          {/* Headline — 2 balanced lines on desktop */}
          <h1 className="font-heading font-extrabold text-[clamp(2.35rem,4.8vw,4.75rem)] leading-[1.03] tracking-[-0.036em] text-[#F7F8F5] max-w-[15ch] sm:max-w-none">
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-studio-line className="block">
                Advanced Medicine.
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-studio-line className="block text-[#B7E9DC]">
                Beyond the Ordinary.
              </span>
            </span>
          </h1>

          {/* Supporting Medical Information */}
          <p
            data-studio-desc
            className="text-[15.5px] sm:text-[17.5px] leading-[1.65] text-[#F7F8F5]/78 max-w-[46ch] font-medium"
          >
            Precision in gastroenterology, liver care and advanced endoscopy. Personalised around
            you.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-2">
            <div data-studio-cta>
              <MagneticButton
                onClick={() => onNavigate('/appointment')}
                className="btn-slide-teal inline-flex items-center gap-2.5 rounded-full bg-[#12665B] hover:bg-[#197C6F] text-[#F7F8F5] px-6 sm:px-7 py-3.5 sm:py-4 text-[13.5px] font-bold tracking-[0.01em] shadow-[0_16px_36px_-12px_rgba(4,23,29,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7E9DC] group transition-colors duration-300"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4 editorial-arrow" />
              </MagneticButton>
            </div>

            <div data-studio-cta>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('specialities');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#F7F8F5]/20 bg-[#F7F8F5]/[0.04] hover:bg-[#F7F8F5]/[0.1] hover:border-[#B7E9DC]/40 active:scale-[0.98] text-[#F7F8F5] px-6 sm:px-7 py-3.5 sm:py-4 text-[13.5px] font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7E9DC] group"
              >
                <span>Explore Expertise</span>
                <ArrowRight className="w-4 h-4 text-[#B7E9DC] editorial-arrow" />
              </button>
            </div>
          </div>

          {/* Mobile-only compact verified credentials */}
          <div
            data-studio-cred
            className="sm:hidden pt-3 flex items-center gap-2.5 text-[11.5px] font-semibold text-[#B7E9DC]/85 border-t border-[#F7F8F5]/10"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#B7E9DC] shrink-0" />
            <span>{qualifications} · {room}</span>
          </div>
        </div>

        {/* RIGHT COLUMN (~45% / 5 cols): Enlarged Doctor Portrait Integrated into Arch */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end self-end z-10">
          {/* Natural environmental contact shadow grounding the portrait inside the arch */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[82%] h-20 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(4,23,29,0.92) 0%, transparent 72%)',
            }}
          />

          <div
            ref={portraitScrollRef}
            className="relative w-full max-w-[380px] sm:max-w-[490px] lg:max-w-none lg:w-[128%] lg:-mr-[10%] lg:-mt-4 will-change-transform origin-bottom"
          >
            <div
              ref={portraitMaskRef}
              className="relative w-full flex items-end justify-center will-change-transform"
            >
              <img
                ref={portraitImgRef}
                src={heroDoctorSrc}
                alt={`${doctorName} — ${qualifications}`}
                width={1254}
                height={1254}
                fetchPriority="high"
                className="block w-full h-auto max-h-[56svh] sm:max-h-[62svh] lg:max-h-[86vh] object-contain object-bottom select-none will-change-transform"
              />
            </div>
          </div>

          {/* Compact Dark Translucent Credentials Panel */}
          <div
            ref={credPointerRef}
            className="hidden sm:block absolute left-2 lg:-left-14 bottom-6 lg:bottom-10 z-30 will-change-transform"
          >
            <div
              data-studio-cred
              className="rounded-2xl bg-[#04171D]/74 backdrop-blur-xl border border-[#B7E9DC]/15 px-4 py-3.5 max-w-[248px]"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#B7E9DC]/85">
                <ShieldCheck className="w-3.5 h-3.5 text-[#398F80] shrink-0" />
                <span>Verified Credentials</span>
              </div>
              <p className="font-heading font-semibold text-[14.5px] text-[#F7F8F5] leading-snug mt-1 tracking-[-0.015em]">
                DM Hepatology · PGIMER
              </p>
              <p className="text-[11.5px] text-[#F7F8F5]/68 mt-0.5 flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-[#B7E9DC]/70 shrink-0" />
                <span>{hospital} · {room}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

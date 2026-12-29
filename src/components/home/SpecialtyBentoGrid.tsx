import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCMS } from '../../context/CMSContext';
import { MEDIA } from '../../assets/media';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SpecialtyBentoGridProps {
  onNavigate: (path: string) => void;
}

/**
 * Editorial 3-Row Clinical Expertise Reset
 *
 * All four specialities are immediately discoverable with zero tabs,
 * zero carousels, zero dark banners, and zero bento grids:
 *   Row 1: Liver & Hepatology (Visual Left / Copy Right)
 *   Row 2: Advanced Endoscopy (Copy Left / Visual Right)
 *   Row 3: Gastroenterology & Weight/Metabolic Care (2 balanced columns)
 */
export const SpecialtyBentoGrid: React.FC<SpecialtyBentoGridProps> = ({ onNavigate }) => {
  const { siteSettings } = useCMS();
  const imageSlots = ((siteSettings as any)?.imageSlots || {}) as Record<string, string>;
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(true);

  // Pause continuous ambient motion when section is outside viewport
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

  // Distinctive GSAP ScrollTrigger Choreography per Row + Scroll-Linked Parallax
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Header line-by-line mask reveal
      const headerTl = gsap.timeline({
        scrollTrigger: { trigger: '[data-ed-header]', start: 'top 84%', once: true },
      });
      headerTl
        .fromTo(
          '[data-ed-label]',
          { x: -12, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.45, ease: 'power4.out' }
        )
        .fromTo(
          '[data-ed-hline]',
          { y: '108%', opacity: 0 },
          { y: '0%', opacity: 1, duration: 0.78, stagger: 0.1, ease: 'expo.out' },
          0.06
        )
        .fromTo(
          '[data-ed-hsub]',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power4.out' },
          0.22
        );

      // Animated scaleX separators
      section.querySelectorAll<HTMLElement>('[data-ed-rule]').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'expo.out',
            scrollTrigger: { trigger: rule, start: 'top 88%', once: true },
          }
        );
      });

      // Row 1 — Liver: image reveals left → right, copy rises via mask
      const r1 = gsap.timeline({
        scrollTrigger: { trigger: '[data-row-1]', start: 'top 82%', once: true },
      });
      r1.fromTo(
        '[data-r1-img]',
        { clipPath: 'inset(0% 100% 0% 0% round 20px)', scale: 1.04 },
        { clipPath: 'inset(0% 0% 0% 0% round 20px)', scale: 1, duration: 0.95, ease: 'expo.out' }
      ).fromTo(
        '[data-r1-copy]',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power4.out' },
        0.16
      );

      // Row 2 — Endoscopy: image reveals right → left
      const r2 = gsap.timeline({
        scrollTrigger: { trigger: '[data-row-2]', start: 'top 82%', once: true },
      });
      r2.fromTo(
        '[data-r2-img]',
        { clipPath: 'inset(0% 0% 0% 100% round 20px)', scale: 1.04 },
        { clipPath: 'inset(0% 0% 0% 0% round 20px)', scale: 1, duration: 0.95, ease: 'expo.out' }
      ).fromTo(
        '[data-r2-copy]',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power4.out' },
        0.16
      );

      // Row 3 — Gastroenterology & Metabolic Care: directional clip + subtle scale
      const r3 = gsap.timeline({
        scrollTrigger: { trigger: '[data-row-3]', start: 'top 84%', once: true },
      });
      r3.fromTo(
        '[data-r3-card]',
        { y: 24, opacity: 0, clipPath: 'inset(6% 0% 0% 0% round 20px)' },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0% round 20px)',
          duration: 0.85,
          stagger: 0.14,
          ease: 'expo.out',
        }
      );

      // Desktop scroll-linked subtle visual parallax
      if (window.innerWidth >= 1024) {
        section.querySelectorAll<HTMLElement>('[data-parallax-img]').forEach((img) => {
          gsap.fromTo(
            img,
            { y: -14, scale: 0.99 },
            {
              y: 18,
              scale: 1.03,
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="specialities"
      data-spec-paused={inView ? 'false' : 'true'}
      className="py-16 sm:py-20 bg-[#F5F5EF] text-[#061D25] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 lg:space-y-14">
        {/* Header */}
        <div
          data-ed-header
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5"
        >
          <div className="space-y-2.5 max-w-2xl">
            <p
              data-ed-label
              className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#008F83]"
            >
              Clinical Expertise
            </p>
            <h2 className="font-heading font-bold text-[clamp(2.25rem,3.5vw,3.5rem)] leading-[1.06] tracking-[-0.032em] text-[#061D25]">
              <span className="block overflow-hidden pb-[0.04em]">
                <span data-ed-hline className="block">
                  Advanced care.
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-ed-hline className="block text-[#064E47]">
                  Designed around you.
                </span>
              </span>
            </h2>
          </div>
          <p
            data-ed-hsub
            className="text-[15.5px] leading-relaxed text-[#45585F] max-w-[38ch]"
          >
            Specialised solutions for digestive, liver and metabolic health.
          </p>
        </div>

        <div data-ed-rule className="h-px w-full bg-[#061D25]/12" />

        {/* ROW 1 — Liver & Hepatology (Visual Left / Copy Right) */}
        <div
          data-row-1
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-5 group">
            <div
              data-r1-img
              className="relative rounded-[20px] overflow-hidden aspect-[16/9] w-full"
            >
              <div data-parallax-img className="w-full h-full spec-ambient-liver">
                <img
                  src={imageSlots['homepage.expertise.liver'] || '/uploads/liver-hepatology-premium.png'}
                  alt="Anatomical illustration of liver and hepatobiliary system"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p
              data-r1-copy
              className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#008F83]"
            >
              01 · Hepatobiliary Care
            </p>
            <h3
              data-r1-copy
              className="font-heading font-bold text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.12] tracking-[-0.025em] text-[#061D25]"
            >
              Liver &amp; Hepatology
            </h3>
            <p
              data-r1-copy
              className="text-[15.5px] leading-[1.68] text-[#45585F] max-w-[58ch]"
            >
              PGIMER-trained super-specialty evaluation for fatty liver (MASLD), viral hepatitis
              B &amp; C, cirrhosis surveillance, and abnormal LFTs — grounded in clear clinical
              staging and transparent follow-up.
            </p>
            <div data-r1-copy className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/hepatology')}
                className="inline-flex items-center gap-2 text-[14px] font-bold text-[#064E47] hover:text-[#008F83] transition-colors group"
              >
                <span className="border-b border-[#064E47]/40 group-hover:border-[#008F83] pb-0.5">
                  Explore Hepatology
                </span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        <div data-ed-rule className="h-px w-full bg-[#061D25]/12" />

        {/* ROW 2 — Advanced Endoscopy (Copy Left / Visual Right) */}
        <div
          data-row-2
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-7 lg:order-1 order-2 space-y-4">
            <p
              data-r2-copy
              className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#008F83]"
            >
              02 · Diagnostic &amp; Therapeutic
            </p>
            <h3
              data-r2-copy
              className="font-heading font-bold text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.12] tracking-[-0.025em] text-[#061D25]"
            >
              Advanced Endoscopy
            </h3>
            <p
              data-r2-copy
              className="text-[15.5px] leading-[1.68] text-[#45585F] max-w-[58ch]"
            >
              Hospital-grade diagnostic upper GI endoscopy and colonoscopy alongside specialised
              fluoroscopic ERCP and Endoscopic Ultrasound (EUS) for bile duct stones, strictures,
              and pancreatic assessment.
            </p>
            <div data-r2-copy className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/endoscopy')}
                className="inline-flex items-center gap-2 text-[14px] font-bold text-[#064E47] hover:text-[#008F83] transition-colors group"
              >
                <span className="border-b border-[#064E47]/40 group-hover:border-[#008F83] pb-0.5">
                  Explore Endoscopy
                </span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 lg:order-2 order-1 group">
            <div
              data-r2-img
              className="relative rounded-[20px] overflow-hidden aspect-[16/9] w-full"
            >
              <div data-parallax-img className="w-full h-full spec-ambient-endoscopy">
                <img
                  src={imageSlots['homepage.expertise.endoscopy'] || '/uploads/advanced-endoscopy-premium.jpg'}
                  alt="Illustrative macro view of a flexible medical endoscope distal tip"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </div>
          </div>
        </div>

        <div data-ed-rule className="h-px w-full bg-[#061D25]/12" />

        {/* ROW 3 — Gastroenterology & Weight/Metabolic Care (2 Balanced Columns) */}
        <div
          data-row-3
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
        >
          {/* Gastroenterology */}
          <article data-r3-card className="lg:col-span-6 space-y-5 group">
            <div className="relative rounded-[20px] overflow-hidden aspect-[16/9]">
              <div data-parallax-img className="w-full h-full spec-ambient-gastro">
                <img
                  src={imageSlots['homepage.expertise.gastro'] || '/uploads/gastroenterology-premium.png'}
                  alt="Anatomical illustration of the human digestive system"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </div>
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#008F83]">
                03 · Digestive Tract
              </p>
              <h3 className="font-heading font-bold text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.15] tracking-[-0.025em] text-[#061D25]">
                Gastroenterology
              </h3>
              <p className="text-[15px] leading-[1.65] text-[#45585F] max-w-[54ch]">
                Calm, evidence-based evaluation for acid reflux, GERD, gastritis, ulcer disease,
                IBS, IBD, and celiac care without unnecessary over-testing.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/gastroenterology')}
                  className="inline-flex items-center gap-2 text-[14px] font-bold text-[#064E47] hover:text-[#008F83] transition-colors group"
                >
                  <span className="border-b border-[#064E47]/40 group-hover:border-[#008F83] pb-0.5">
                    Explore Gastroenterology
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </article>

          {/* Weight & Metabolic Care */}
          <article data-r3-card className="lg:col-span-6 space-y-5 group">
            <div className="relative rounded-[20px] overflow-hidden aspect-[16/9]">
              <div data-parallax-img className="w-full h-full spec-ambient-metabolic">
                <img
                  src={imageSlots['homepage.expertise.metabolic'] || '/uploads/weight-metabolic-care-premium.png'}
                  alt="Illustrative stomach anatomy and endoscopic sleeve gastroplasty visual"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </div>
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#008F83]">
                04 · Endoscopic &amp; Lifestyle
              </p>
              <h3 className="font-heading font-bold text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.15] tracking-[-0.025em] text-[#061D25]">
                Weight &amp; Metabolic Care
              </h3>
              <p className="text-[15px] leading-[1.65] text-[#45585F] max-w-[54ch]">
                Individualised metabolic review including suitability counselling on endoscopic
                sleeve gastroplasty (ESG) integrated with fatty liver screening.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex items-center gap-2 text-[14px] font-bold text-[#064E47] hover:text-[#008F83] transition-colors group"
                >
                  <span className="border-b border-[#064E47]/40 group-hover:border-[#008F83] pb-0.5">
                    Explore All Services
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MEDIA } from '../../assets/media';
import { SectionLabel, LUXURY_EASE } from '../common/MotionPrimitives';
import {
  AmbientLight,
  SplitTextReveal,
  MagneticCTA,
  CinematicReveal,
} from '../common/LuxuryMotion';
import { ArrowRight, Info, RotateCcw } from 'lucide-react';

interface InteractiveAnatomyProps {
  onNavigate: (path: string) => void;
}

type OrganId =
  | 'oesophagus'
  | 'liver'
  | 'gallbladder'
  | 'stomach'
  | 'pancreas'
  | 'small-intestine'
  | 'large-intestine';

interface OrganInfo {
  id: OrganId;
  index: string;
  name: string;
  system: string;
  summary: string;
  conditions: string[];
  evaluations: string[];
  route: string;
  routeLabel: string;
  /** Exact percentage coordinates on digestive_atlas_plate_1798455749316.jpg */
  pin: { x: number; y: number };
  zoom: { scale: number; ox: number; oy: number };
}

const ORGANS: OrganInfo[] = [
  {
    id: 'oesophagus',
    index: '01',
    name: 'Oesophagus',
    system: 'Upper GI Tract',
    summary:
      'Muscular conduit guiding food smoothly from the pharynx into the stomach, safeguarded by the lower oesophageal sphincter against acid reflux.',
    conditions: ['Acid reflux & GERD', 'Swallowing difficulty', 'Oesophagitis', 'Barrett’s surveillance'],
    evaluations: ['Upper GI endoscopy', 'Targeted mucosal biopsy'],
    route: '/gastroenterology',
    routeLabel: 'Gastroenterology',
    pin: { x: 52, y: 12 },
    zoom: { scale: 1.48, ox: 52, oy: 14 },
  },
  {
    id: 'liver',
    index: '02',
    name: 'Liver',
    system: 'Hepatobiliary',
    summary:
      'Primary metabolic organ beneath the right ribcage. It filters blood, synthesises essential proteins, and produces bile silently without internal pain receptors.',
    conditions: ['Fatty liver (MASLD)', 'Viral hepatitis B & C', 'Cirrhosis care', 'Abnormal LFTs'],
    evaluations: ['Liver function profile', 'Elastography / FibroScan'],
    route: '/hepatology',
    routeLabel: 'Hepatology & Liver',
    pin: { x: 34, y: 31 },
    zoom: { scale: 1.45, ox: 34, oy: 31 },
  },
  {
    id: 'gallbladder',
    index: '03',
    name: 'Gallbladder',
    system: 'Biliary Tree',
    summary:
      'Pear-shaped reservoir beneath the hepatic lobe storing concentrated bile and delivering it via the cystic and common bile ducts.',
    conditions: ['Gallstones', 'Bile duct stones', 'Obstructive jaundice', 'Biliary strictures'],
    evaluations: ['Abdominal ultrasound', 'MRCP, ERCP & EUS'],
    route: '/ercp-eus',
    routeLabel: 'ERCP & EUS',
    pin: { x: 32, y: 40 },
    zoom: { scale: 1.7, ox: 35, oy: 39 },
  },
  {
    id: 'stomach',
    index: '04',
    name: 'Stomach',
    system: 'Upper GI Tract',
    summary:
      'J-shaped muscular reservoir mixing digestive acid and enzymes — central to ulcer evaluation, gastritis treatment, and endoscopic weight care.',
    conditions: ['Gastritis & H. pylori', 'Peptic ulcers', 'Chronic indigestion', 'Metabolic weight review'],
    evaluations: ['Diagnostic gastroscopy', 'H. pylori testing'],
    route: '/endoscopy',
    routeLabel: 'Endoscopy Care',
    pin: { x: 64, y: 35 },
    zoom: { scale: 1.48, ox: 62, oy: 35 },
  },
  {
    id: 'pancreas',
    index: '05',
    name: 'Pancreas',
    system: 'Pancreaticobiliary',
    summary:
      'Deep retroperitoneal gland spanning behind the stomach from the duodenal curve, governing digestive enzymes and blood-glucose regulation.',
    conditions: ['Pancreatitis', 'Pancreatic cysts', 'Ductal obstruction', 'Unexplained weight loss'],
    evaluations: ['Endoscopic Ultrasound (EUS)', 'CT / MRI correlation'],
    route: '/ercp-eus',
    routeLabel: 'EUS Evaluation',
    pin: { x: 45, y: 47 },
    zoom: { scale: 1.65, ox: 46, oy: 46 },
  },
  {
    id: 'small-intestine',
    index: '06',
    name: 'Small Intestine',
    system: 'Mid GI Tract',
    summary:
      'Folded jejunal and ileal loops occupying the central abdomen, responsible for absorbing nutrients, vitamins, and electrolytes.',
    conditions: ['Celiac disease', 'Malabsorption', 'Small-bowel Crohn’s', 'Chronic bloating'],
    evaluations: ['Celiac & stool tests', 'Endoscopic biopsy review'],
    route: '/digestive-health',
    routeLabel: 'Digestive Health',
    pin: { x: 50, y: 66 },
    zoom: { scale: 1.42, ox: 50, oy: 65 },
  },
  {
    id: 'large-intestine',
    index: '07',
    name: 'Large Intestine',
    system: 'Lower GI Tract',
    summary:
      'Segmented colon framing the abdominal cavity in ascending, transverse, descending, and sigmoid arches to conserve water and host gut flora.',
    conditions: ['IBS', 'Ulcerative colitis (IBD)', 'Chronic bowel changes', 'Colorectal screening'],
    evaluations: ['Diagnostic colonoscopy', 'Polyp & biopsy review'],
    route: '/conditions',
    routeLabel: 'Bowel Conditions',
    pin: { x: 74, y: 64 },
    zoom: { scale: 1.38, ox: 64, oy: 60 },
  },
];

/**
 * Phase 9 Section 05 — Dark Midnight Navy Interactive Digestive Anatomy Stage
 * Textbook-accurate anatomical plate with smooth camera zoom, focus dimming,
 * animated SVG leader lines, and frosted-glass clinical detail panel.
 */
export const InteractiveAnatomy: React.FC<InteractiveAnatomyProps> = ({ onNavigate }) => {
  const [selectedId, setSelectedId] = useState<OrganId>('liver');
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  useEffect(() => {
    window.dispatchEvent(new Event('app:scrolltrigger-refresh'));
  }, []);

  const active = ORGANS.find((o) => o.id === selectedId) || ORGANS[1];

  const handleSelect = (id: OrganId) => {
    setSelectedId(id);
    setIsZoomed(true);
  };

  return (
    <section
      id="digestive-anatomy"
      className="py-16 sm:py-20 lg:py-24 bg-[#071D25] grain-overlay text-[#F7F8F5] relative overflow-hidden"
    >
      <AmbientLight tone="dark" showContours={false} />

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 lg:mb-12">
          <div>
            <SectionLabel tone="dark" index="03">
              Interactive Anatomy
            </SectionLabel>
            <SplitTextReveal
              as="h2"
              className="font-heading font-bold text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.06] tracking-[-0.032em] mt-3 text-[#F7F8F5]"
            >
              Explore the{' '}
              <span className="font-accent-serif text-[1.08em] font-medium text-[#B7E9DC]">
                digestive
              </span>{' '}
              system.
            </SplitTextReveal>
          </div>
          <CinematicReveal delay={0.1}>
            <p className="text-[14.5px] text-[#F7F8F5]/74 max-w-[44ch] leading-relaxed">
              Select an organ pin to zoom the anatomical viewport, isolate the structure, and view
              common conditions and evaluation methods.
            </p>
          </CinematicReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left: Studio-Lit Anatomical Atlas */}
          <CinematicReveal delay={0.1} className="lg:col-span-6">
            <div className="relative rounded-[28px] bg-[#04141A] border border-[#B7E9DC]/16 overflow-hidden shadow-[0_36px_80px_-30px_rgba(0,0,0,0.65)]">
              {/* Top Organ Selector Strip */}
              <div className="relative z-20 flex items-center justify-between gap-2 px-5 py-3.5 border-b border-[#F7F8F5]/10 bg-[#071D25]/90 backdrop-blur-md">
                <div
                  className="flex items-center gap-4 overflow-x-auto no-scrollbar"
                  role="tablist"
                  aria-label="Digestive organs"
                >
                  {ORGANS.map((o) => {
                    const isActive = o.id === selectedId;
                    return (
                      <button
                        key={o.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleSelect(o.id)}
                        className={`text-[11.5px] font-bold whitespace-nowrap pb-1 border-b-2 transition-colors shrink-0 ${
                          isActive
                            ? 'text-[#B7E9DC] border-[#008F83]'
                            : 'text-[#F7F8F5]/55 border-transparent hover:text-[#F7F8F5]'
                        }`}
                      >
                        {o.name}
                      </button>
                    );
                  })}
                </div>
                {isZoomed && (
                  <button
                    type="button"
                    onClick={() => setIsZoomed(false)}
                    title="Reset full atlas view"
                    aria-label="Reset full anatomy view"
                    className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center bg-[#F7F8F5]/10 text-[#B7E9DC] hover:bg-[#008F83] hover:text-[#F7F8F5] transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Zoomable Viewport */}
              <div className="relative aspect-[3/3.25] max-h-[540px] w-full overflow-hidden bg-[#04141A]">
                <motion.div
                  animate={{ scale: isZoomed ? active.zoom.scale : 1 }}
                  transition={{ duration: 0.65, ease: LUXURY_EASE }}
                  style={{ transformOrigin: `${active.zoom.ox}% ${active.zoom.oy}%` }}
                  className="relative w-full h-full"
                >
                  <img
                    src={MEDIA.digestiveAtlasPlate}
                    alt="Educational anatomical illustration of the human digestive system"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain atlas-vignette select-none"
                  />

                  {/* Focus Dimming Vignette */}
                  <motion.div
                    aria-hidden="true"
                    animate={{
                      opacity: isZoomed ? 1 : 0,
                      background: `radial-gradient(circle 22% at ${active.pin.x}% ${active.pin.y}%, transparent 0%, rgba(4,20,26,0.58) 100%)`,
                    }}
                    transition={{ duration: 0.5, ease: LUXURY_EASE }}
                    className="pointer-events-none absolute inset-0"
                  />

                  {/* Animated Leader Line */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 w-full h-full"
                  >
                    <motion.line
                      key={active.id}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.85 }}
                      transition={{ duration: 0.52, ease: LUXURY_EASE }}
                      x1={active.pin.x}
                      y1={active.pin.y}
                      x2={98}
                      y2={active.pin.y}
                      stroke="#B7E9DC"
                      strokeWidth="0.34"
                    />
                  </svg>

                  {/* Interactive Organ Pins */}
                  {ORGANS.map((organ) => {
                    const isActive = organ.id === selectedId;
                    return (
                      <button
                        key={organ.id}
                        type="button"
                        onClick={() => handleSelect(organ.id)}
                        aria-label={`${organ.name}: ${organ.system}`}
                        aria-pressed={isActive}
                        style={{ left: `${organ.pin.x}%`, top: `${organ.pin.y}%` }}
                        className={`hotspot-ring absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold tabular-nums transition-all duration-300 ${
                          isActive
                            ? 'bg-[#B7E9DC] text-[#071D25] scale-120 shadow-[0_0_0_6px_rgba(0,143,131,0.3)] z-20'
                            : 'bg-[#071D25]/88 text-[#F7F8F5] border border-[#B7E9DC]/55 hover:bg-[#008F83] hover:scale-110 z-10'
                        }`}
                      >
                        {organ.index.slice(1)}
                      </button>
                    );
                  })}
                </motion.div>

                <div className="pointer-events-none absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#B7E9DC]/70">
                  <span>Fig. {active.index}</span>
                  <span>{isZoomed ? 'Focused Region' : 'Anterior View'}</span>
                </div>
              </div>
            </div>
          </CinematicReveal>

          {/* Right: Frosted Glass Clinical Detail Card */}
          <CinematicReveal delay={0.16} className="lg:col-span-6">
            <div className="glass-dark rounded-[28px] p-7 sm:p-9 lg:p-10 min-h-[380px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.32, ease: LUXURY_EASE }}
                  className="space-y-6"
                >
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8AD7F]">
                      {active.index} · {active.system}
                    </p>
                    <h3 className="font-heading font-bold text-[clamp(2rem,3.4vw,2.9rem)] text-[#F7F8F5] mt-1 leading-[1.06] tracking-[-0.03em]">
                      {active.name}
                    </h3>
                    <p className="text-[15px] leading-[1.72] text-[#F7F8F5]/78 mt-3 max-w-[52ch]">
                      {active.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-[#F7F8F5]/12 py-5">
                    <div>
                      <h4 className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#B7E9DC] mb-3">
                        Common Conditions
                      </h4>
                      <ul className="space-y-2 text-[13.5px] text-[#F7F8F5]/86">
                        {active.conditions.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="text-[#008F83] font-bold">—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#B7E9DC] mb-3">
                        Typical Evaluation
                      </h4>
                      <ul className="space-y-2 text-[13.5px] text-[#F7F8F5]/86">
                        {active.evaluations.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="text-[#C8AD7F] font-bold">—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-5">
                    <MagneticCTA
                      onClick={() => onNavigate(active.route)}
                      className="btn-slide-teal inline-flex items-center gap-2 rounded-full bg-[#B7E9DC] text-[#071D25] px-6 py-3.5 text-[13px] font-bold group"
                    >
                      <span>Explore {active.routeLabel}</span>
                      <ArrowRight className="w-4 h-4 editorial-arrow" />
                    </MagneticCTA>
                    <button
                      type="button"
                      onClick={() => onNavigate('/appointment')}
                      className="link-underline text-[13px] font-semibold text-[#F7F8F5]/85 hover:text-[#B7E9DC] transition-colors"
                    >
                      Book an evaluation
                    </button>
                  </div>

                  <p className="text-[11.5px] text-[#F7F8F5]/58 flex items-start gap-2">
                    <Info className="w-3.5 h-3.5 text-[#008F83] mt-0.5 shrink-0" />
                    <span>
                      Educational illustration — not diagnostic imaging and does not replace
                      in-person consultation.
                    </span>
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </CinematicReveal>
        </div>
      </div>
    </section>
  );
};

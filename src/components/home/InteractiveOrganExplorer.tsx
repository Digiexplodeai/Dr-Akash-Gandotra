import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionLabel, LUXURY_EASE } from '../common/MotionPrimitives';
import { RevealText, MagneticButton } from '../common/MotionEngine';
import { ArrowRight, Info, RotateCcw } from 'lucide-react';

interface InteractiveOrganExplorerProps {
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

interface OrganData {
  id: OrganId;
  name: string;
  system: string;
  stageIndex: number;
  summary: string;
  conditions: string[];
  evaluations: string[];
  route: string;
  routeLabel: string;
  focusPoint: { x: number; y: number };
}

interface CameraStage {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  narrative: string;
  viewBox: string;
  organs: OrganId[];
  defaultOrgan: OrganId;
}

const CAMERA_STAGES: CameraStage[] = [
  {
    id: 'complete',
    index: '01',
    eyebrow: 'Overview Camera',
    title: 'The complete digestive axis.',
    narrative:
      'From the oesophagus to the colon, every organ works in silent coordination with the liver, gallbladder, and pancreas to digest nutrients and regulate metabolism.',
    viewBox: '0 0 400 450',
    organs: ['oesophagus', 'liver', 'gallbladder', 'stomach', 'pancreas', 'small-intestine', 'large-intestine'],
    defaultOrgan: 'liver',
  },
  {
    id: 'upper-gi',
    index: '02',
    eyebrow: 'Upper GI Focus',
    title: 'Oesophagus & Stomach.',
    narrative:
      'The muscular food pipe and flexible stomach chamber initiate mechanical and enzymatic digestion — central to reflux, ulcer evaluation, and upper GI endoscopy.',
    viewBox: '115 20 220 250',
    organs: ['oesophagus', 'stomach'],
    defaultOrgan: 'stomach',
  },
  {
    id: 'hepatobiliary',
    index: '03',
    eyebrow: 'Hepatobiliary Focus',
    title: 'Liver & Gallbladder.',
    narrative:
      'Working quietly without internal pain fibres, the liver filters blood, synthesises vital proteins, and channels bile through the gallbladder and ductal network.',
    viewBox: '65 110 196 168',
    organs: ['liver', 'gallbladder'],
    defaultOrgan: 'liver',
  },
  {
    id: 'pancreaticobiliary',
    index: '04',
    eyebrow: 'Pancreaticobiliary Focus',
    title: 'Pancreas & Biliary Axis.',
    narrative:
      'Nestled deep behind the stomach, the pancreas and bile ducts share a delicate junction often best evaluated using Endoscopic Ultrasound (EUS) and ERCP.',
    viewBox: '112 178 214 156',
    organs: ['pancreas', 'gallbladder'],
    defaultOrgan: 'pancreas',
  },
  {
    id: 'lower-gi',
    index: '05',
    eyebrow: 'Mid & Lower GI Focus',
    title: 'Small & Large Intestine.',
    narrative:
      'Coiled loops of small intestine absorb essential nutrients while the surrounding colon regulates water balance, bowel comfort, and mucosal health.',
    viewBox: '84 264 236 184',
    organs: ['small-intestine', 'large-intestine'],
    defaultOrgan: 'large-intestine',
  },
];

const ORGANS: OrganData[] = [
  {
    id: 'oesophagus',
    name: 'Oesophagus',
    system: 'Upper GI Tract',
    stageIndex: 1,
    summary:
      'The muscular food pipe carrying meals from the throat to the stomach, guarded by a lower sphincter that helps prevent acid reflux.',
    conditions: ['Acid reflux & GERD', 'Swallowing difficulty (dysphagia)', 'Oesophagitis', 'Barrett’s surveillance'],
    evaluations: ['Upper GI endoscopy', 'Targeted mucosal biopsies', 'Motility symptom review'],
    route: '/gastroenterology',
    routeLabel: 'Explore Gastroenterology',
    focusPoint: { x: 204, y: 86 },
  },
  {
    id: 'liver',
    name: 'Liver',
    system: 'Hepatobiliary',
    stageIndex: 2,
    summary:
      'The central metabolic organ — filtering blood, producing bile, synthesising proteins, and supporting energy balance quietly without internal pain fibres.',
    conditions: ['Fatty liver (MASLD)', 'Viral hepatitis B & C', 'Liver cirrhosis', 'Elevated liver enzymes'],
    evaluations: ['Liver function profile', 'Elastography / FibroScan', 'Ultrasound & clinical staging'],
    route: '/hepatology',
    routeLabel: 'Explore Hepatology',
    focusPoint: { x: 146, y: 174 },
  },
  {
    id: 'gallbladder',
    name: 'Gallbladder',
    system: 'Biliary System',
    stageIndex: 2,
    summary:
      'A pear-shaped reservoir beneath the liver that stores and concentrates bile before releasing it into the small intestine during digestion.',
    conditions: ['Gallstones', 'Bile duct stones', 'Obstructive jaundice', 'Biliary stricture evaluation'],
    evaluations: ['Abdominal ultrasound', 'MRCP imaging review', 'ERCP & EUS when indicated'],
    route: '/ercp-eus',
    routeLabel: 'Explore ERCP & EUS',
    focusPoint: { x: 148, y: 224 },
  },
  {
    id: 'stomach',
    name: 'Stomach',
    system: 'Upper GI Tract',
    stageIndex: 1,
    summary:
      'A flexible muscular chamber combining acid and enzymes to break down food — central to ulcer evaluation, gastritis care, and endoscopic weight therapies.',
    conditions: ['Gastritis & H. pylori', 'Peptic ulcers', 'Chronic indigestion', 'Weight management counselling'],
    evaluations: ['High-definition gastroscopy', 'H. pylori testing', 'Endoscopic assessment'],
    route: '/endoscopy',
    routeLabel: 'Explore Endoscopy',
    focusPoint: { x: 244, y: 198 },
  },
  {
    id: 'pancreas',
    name: 'Pancreas',
    system: 'Pancreaticobiliary',
    stageIndex: 3,
    summary:
      'Situated deep behind the stomach, the pancreas produces essential digestive enzymes and regulates blood sugar through hormones such as insulin.',
    conditions: ['Acute & chronic pancreatitis', 'Pancreatic cysts', 'Ductal obstruction', 'Unexplained weight loss'],
    evaluations: ['Endoscopic Ultrasound (EUS)', 'EUS-guided sampling', 'CT / MRI correlation'],
    route: '/ercp-eus',
    routeLabel: 'Explore EUS Evaluation',
    focusPoint: { x: 228, y: 258 },
  },
  {
    id: 'small-intestine',
    name: 'Small Intestine',
    system: 'Mid GI Tract',
    stageIndex: 4,
    summary:
      'The longest segment of the digestive tract, responsible for absorbing the majority of dietary nutrients, vitamins, and electrolytes.',
    conditions: ['Celiac disease', 'Malabsorption', 'Small-bowel Crohn’s disease', 'Chronic bloating'],
    evaluations: ['Celiac antibody & stool tests', 'Endoscopic biopsy review', 'Imaging correlation'],
    route: '/digestive-health',
    routeLabel: 'Explore Digestive Health',
    focusPoint: { x: 202, y: 348 },
  },
  {
    id: 'large-intestine',
    name: 'Large Intestine',
    system: 'Lower GI Tract',
    stageIndex: 4,
    summary:
      'The colon frames the abdomen, reabsorbing water and hosting a diverse microbiome essential to bowel regularity and mucosal wellness.',
    conditions: ['Irritable Bowel Syndrome (IBS)', 'Ulcerative colitis (IBD)', 'Chronic diarrhoea / constipation', 'Colorectal screening'],
    evaluations: ['Diagnostic colonoscopy', 'Polyp evaluation', 'Mucosal biopsy review'],
    route: '/conditions',
    routeLabel: 'Explore Bowel Conditions',
    focusPoint: { x: 270, y: 340 },
  },
];

export const InteractiveOrganExplorer: React.FC<InteractiveOrganExplorerProps> = ({ onNavigate }) => {
  const [stageIndex, setStageIndex] = useState<number>(0);
  const [selectedId, setSelectedId] = useState<OrganId>('liver');
  const [manualOverride, setManualOverride] = useState<boolean>(false);
  const chapterRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeStage = CAMERA_STAGES[stageIndex] || CAMERA_STAGES[0];
  const activeOrgan = ORGANS.find((o) => o.id === selectedId) || ORGANS[1];
  const isSelected = (id: OrganId) => selectedId === id;
  const isInStage = (id: OrganId) => activeStage.organs.includes(id);

  // Desktop scroll-driven camera focus via IntersectionObserver (never locks scroll)
  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 1024) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (manualOverride) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.stageIdx);
            if (!Number.isNaN(idx)) {
              setStageIndex(idx);
              setSelectedId(CAMERA_STAGES[idx].defaultOrgan);
            }
          }
        });
      },
      { rootMargin: '-38% 0px -42% 0px', threshold: 0.1 }
    );

    chapterRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [manualOverride]);

  const handleSelectStage = (idx: number) => {
    setManualOverride(true);
    setStageIndex(idx);
    setSelectedId(CAMERA_STAGES[idx].defaultOrgan);
    window.setTimeout(() => setManualOverride(false), 3500);
  };

  const handleSelectOrgan = (id: OrganId) => {
    const organ = ORGANS.find((o) => o.id === id);
    if (!organ) return;
    setManualOverride(true);
    setSelectedId(id);
    setStageIndex(organ.stageIndex);
    window.setTimeout(() => setManualOverride(false), 3500);
  };

  return (
    <section
      id="interactive-digestive-explorer"
      className="py-24 lg:py-32 bg-[#F7F5EF] text-[#081C2C] relative"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-12 lg:mb-16">
          <SectionLabel index="03">Scroll-Driven Anatomy Camera</SectionLabel>
          <RevealText
            as="h2"
            className="font-serif text-[clamp(2.2rem,4.1vw,3.65rem)] leading-[1.08] mt-4 font-normal text-[#081C2C]"
          >
            Five chapters inside the{' '}
            <span className="italic text-[#007F80]">digestive system.</span>
          </RevealText>
          <p className="text-[16px] text-[#4A5A67] mt-4 leading-[1.72] max-w-[58ch]">
            Scroll through the five clinical focus stages on desktop — or tap any stage or organ
            directly — to zoom the anatomical camera and explore evaluation pathways.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Camera Frame (Desktop) */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-5">
            <div className="relative rounded-[32px] mesh-midnight grain-overlay p-5 sm:p-7 border border-[#C6A674]/22 editorial-shadow-navy overflow-hidden">
              {/* Top Minimal Camera Header */}
              <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em]">
                  <span className="text-[#C6A674] tabular-nums">{activeStage.index} / 05</span>
                  <span className="text-[#F7F5EF]/25">·</span>
                  <span className="text-[#B9E5DF]/80">{activeStage.eyebrow}</span>
                </div>
                {stageIndex !== 0 && (
                  <button
                    type="button"
                    onClick={() => handleSelectStage(0)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9E5DF]/80 hover:text-[#C6A674] transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset View
                  </button>
                )}
              </div>

              {/* Animated Camera SVG */}
              <motion.svg
                animate={{ viewBox: activeStage.viewBox }}
                transition={{ duration: 0.95, ease: LUXURY_EASE }}
                className="w-full max-w-[420px] aspect-[400/450] mx-auto h-auto relative z-10 select-none overflow-visible"
                role="img"
                aria-label={`Interactive anatomical camera focused on ${activeStage.title}`}
              >
                <defs>
                  <linearGradient id="organTealActive3" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#007F80" />
                    <stop offset="100%" stopColor="#48C0BA" />
                  </linearGradient>
                  <linearGradient id="organGoldActive3" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C6A674" />
                    <stop offset="100%" stopColor="#EAD4A7" />
                  </linearGradient>
                  <radialGradient id="focusHalo3" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(198,166,116,0.42)" />
                    <stop offset="100%" stopColor="rgba(198,166,116,0)" />
                  </radialGradient>
                </defs>

                {/* Torso contour */}
                <path
                  d="M112 22 C108 75, 86 130, 82 210 C76 290, 86 410, 112 428 L288 428 C314 410, 324 290, 318 210 C314 130, 292 75, 288 22"
                  fill="none"
                  stroke="rgba(185,229,223,0.12)"
                  strokeWidth="1.2"
                  strokeDasharray="4 6"
                />

                {/* Smooth Animated Focus Halo */}
                <motion.circle
                  animate={{ cx: activeOrgan.focusPoint.x, cy: activeOrgan.focusPoint.y }}
                  transition={{ duration: 0.65, ease: LUXURY_EASE }}
                  r="58"
                  fill="url(#focusHalo3)"
                  className="pointer-events-none"
                />

                {/* Oesophagus */}
                <g
                  onClick={() => handleSelectOrgan('oesophagus')}
                  className="cursor-pointer transition-opacity duration-500"
                  style={{ opacity: isInStage('oesophagus') ? 1 : 0.28 }}
                  role="button"
                  tabIndex={0}
                  aria-label="Oesophagus"
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectOrgan('oesophagus')}
                >
                  <path
                    d="M192 26 C192 68, 195 112, 200 156 L216 154 C211 112, 209 68, 209 26 Z"
                    fill={isSelected('oesophagus') ? 'url(#organTealActive3)' : 'rgba(185,229,223,0.22)'}
                    stroke={isSelected('oesophagus') ? '#C6A674' : 'rgba(185,229,223,0.4)'}
                    strokeWidth={isSelected('oesophagus') ? 2.1 : 1}
                  />
                </g>

                {/* Large Intestine */}
                <g
                  onClick={() => handleSelectOrgan('large-intestine')}
                  className="cursor-pointer transition-opacity duration-500"
                  style={{ opacity: isInStage('large-intestine') ? 1 : 0.25 }}
                  role="button"
                  tabIndex={0}
                  aria-label="Large Intestine"
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectOrgan('large-intestine')}
                >
                  <path
                    d="M126 392 C112 365, 114 316, 134 296 C154 276, 246 276, 266 296 C286 316, 290 365, 274 392 C258 416, 206 410, 202 428"
                    fill="none"
                    stroke={isSelected('large-intestine') ? 'url(#organTealActive3)' : 'rgba(185,229,223,0.22)'}
                    strokeWidth={isSelected('large-intestine') ? 27 : 22}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Small Intestine */}
                <g
                  onClick={() => handleSelectOrgan('small-intestine')}
                  className="cursor-pointer transition-opacity duration-500"
                  style={{ opacity: isInStage('small-intestine') ? 1 : 0.25 }}
                  role="button"
                  tabIndex={0}
                  aria-label="Small Intestine"
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectOrgan('small-intestine')}
                >
                  <path
                    d="M154 322 C176 310, 224 310, 242 328 C256 342, 148 344, 158 362 C168 378, 236 356, 242 378 C246 392, 174 392, 166 382"
                    fill="none"
                    stroke={isSelected('small-intestine') ? 'url(#organGoldActive3)' : 'rgba(185,229,223,0.34)'}
                    strokeWidth={isSelected('small-intestine') ? 10 : 7}
                    strokeLinecap="round"
                  />
                </g>

                {/* Pancreas */}
                <g
                  onClick={() => handleSelectOrgan('pancreas')}
                  className="cursor-pointer transition-opacity duration-500"
                  style={{ opacity: isInStage('pancreas') ? 1 : 0.28 }}
                  role="button"
                  tabIndex={0}
                  aria-label="Pancreas"
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectOrgan('pancreas')}
                >
                  <path
                    d="M174 264 C194 252, 248 250, 276 244 C290 241, 294 256, 278 264 C252 276, 198 282, 174 276 C164 274, 166 268, 174 264 Z"
                    fill={isSelected('pancreas') ? 'url(#organGoldActive3)' : 'rgba(198,166,116,0.28)'}
                    stroke={isSelected('pancreas') ? '#F7F5EF' : 'rgba(198,166,116,0.55)'}
                    strokeWidth={isSelected('pancreas') ? 2.1 : 1}
                  />
                </g>

                {/* Stomach */}
                <g
                  onClick={() => handleSelectOrgan('stomach')}
                  className="cursor-pointer transition-opacity duration-500"
                  style={{ opacity: isInStage('stomach') ? 1 : 0.28 }}
                  role="button"
                  tabIndex={0}
                  aria-label="Stomach"
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectOrgan('stomach')}
                >
                  <path
                    d="M204 156 C236 144, 286 156, 290 198 C294 240, 250 264, 208 260 C178 256, 168 232, 176 218 C184 204, 214 218, 224 196 C232 178, 208 172, 204 156 Z"
                    fill={isSelected('stomach') ? 'url(#organTealActive3)' : 'rgba(185,229,223,0.22)'}
                    stroke={isSelected('stomach') ? '#C6A674' : 'rgba(185,229,223,0.48)'}
                    strokeWidth={isSelected('stomach') ? 2.2 : 1.1}
                  />
                </g>

                {/* Liver */}
                <g
                  onClick={() => handleSelectOrgan('liver')}
                  className="cursor-pointer transition-opacity duration-500"
                  style={{ opacity: isInStage('liver') ? 1 : 0.28 }}
                  role="button"
                  tabIndex={0}
                  aria-label="Liver"
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectOrgan('liver')}
                >
                  <path
                    d="M96 176 C100 138, 162 128, 220 144 C236 149, 238 164, 216 176 C188 190, 152 214, 114 230 C98 236, 92 204, 96 176 Z"
                    fill={isSelected('liver') ? 'url(#organTealActive3)' : 'rgba(0,127,128,0.42)'}
                    stroke={isSelected('liver') ? '#C6A674' : 'rgba(185,229,223,0.52)'}
                    strokeWidth={isSelected('liver') ? 2.3 : 1.1}
                  />
                  <path
                    d="M172 138 C170 156, 164 176, 156 196"
                    fill="none"
                    stroke={isSelected('liver') ? 'rgba(247,245,239,0.55)' : 'rgba(185,229,223,0.25)'}
                    strokeWidth="1.2"
                  />
                </g>

                {/* Gallbladder */}
                <g
                  onClick={() => handleSelectOrgan('gallbladder')}
                  className="cursor-pointer transition-opacity duration-500"
                  style={{ opacity: isInStage('gallbladder') ? 1 : 0.28 }}
                  role="button"
                  tabIndex={0}
                  aria-label="Gallbladder"
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectOrgan('gallbladder')}
                >
                  <path
                    d="M150 208 C156 202, 162 214, 158 228 C154 242, 138 242, 136 228 C134 218, 144 214, 150 208 Z"
                    fill={isSelected('gallbladder') ? 'url(#organGoldActive3)' : 'rgba(198,166,116,0.48)'}
                    stroke={isSelected('gallbladder') ? '#F7F5EF' : '#C6A674'}
                    strokeWidth={isSelected('gallbladder') ? 2.1 : 1.1}
                  />
                </g>

                {/* Target Reticle */}
                <motion.circle
                  animate={{ cx: activeOrgan.focusPoint.x, cy: activeOrgan.focusPoint.y }}
                  transition={{ duration: 0.65, ease: LUXURY_EASE }}
                  r="10"
                  fill="none"
                  stroke="#C6A674"
                  strokeWidth="1.2"
                  className="pointer-events-none"
                />
                <motion.circle
                  animate={{ cx: activeOrgan.focusPoint.x, cy: activeOrgan.focusPoint.y }}
                  transition={{ duration: 0.65, ease: LUXURY_EASE }}
                  r="3"
                  fill="#F7F5EF"
                  className="pointer-events-none"
                />
              </motion.svg>

              {/* Direct Organ Selector Strip */}
              <div
                className="relative z-10 flex flex-wrap justify-center gap-1.5 mt-4 pt-4 border-t border-[#F7F5EF]/10"
                role="tablist"
                aria-label="Select digestive organ"
              >
                {ORGANS.map((organ) => (
                  <button
                    key={organ.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected(organ.id)}
                    onClick={() => handleSelectOrgan(organ.id)}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                      isSelected(organ.id)
                        ? 'bg-[#C6A674] text-[#081C2C]'
                        : 'text-[#B9E5DF]/72 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {organ.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Organ Editorial Detail Strip */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeOrgan.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: LUXURY_EASE }}
                className="pt-2 space-y-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#007F80]">
                      {activeOrgan.system}
                    </p>
                    <h3 className="font-serif text-[28px] text-[#081C2C] font-normal leading-tight mt-0.5">
                      {activeOrgan.name}
                    </h3>
                  </div>
                  <MagneticButton
                    onClick={() => onNavigate(activeOrgan.route)}
                    className="btn-slide-dark inline-flex items-center gap-2 rounded-full bg-[#081C2C] text-[#F7F5EF] px-5 py-2.5 text-[13px] font-semibold group"
                  >
                    {activeOrgan.routeLabel}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </MagneticButton>
                </div>

                <p className="text-[14.5px] leading-[1.68] text-[#4A5A67]">{activeOrgan.summary}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#081C2C]/10 pt-4 text-[13px]">
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#C6A674] mb-1.5">
                      Common Conditions
                    </p>
                    <p className="text-[#081C2C]/82 leading-relaxed">
                      {activeOrgan.conditions.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#C6A674] mb-1.5">
                      Typical Evaluation
                    </p>
                    <p className="text-[#081C2C]/82 leading-relaxed">
                      {activeOrgan.evaluations.join(' · ')}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Scrolling 5-Chapter Story Track */}
          <div className="lg:col-span-6 space-y-4 lg:space-y-24 lg:py-10">
            {CAMERA_STAGES.map((stage, idx) => {
              const active = idx === stageIndex;
              return (
                <button
                  key={stage.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  data-stage-idx={idx}
                  type="button"
                  onClick={() => handleSelectStage(idx)}
                  className={`w-full text-left block pl-6 sm:pl-8 py-5 border-l-2 transition-all duration-500 ${
                    active
                      ? 'border-[#C6A674] opacity-100'
                      : 'border-[#081C2C]/12 opacity-62 hover:opacity-90'
                  }`}
                >
                  <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em]">
                    <span className={active ? 'text-[#C6A674] tabular-nums' : 'text-[#081C2C]/45 tabular-nums'}>
                      Stage {stage.index}
                    </span>
                    <span className="text-[#081C2C]/22">/</span>
                    <span className={active ? 'text-[#007F80]' : 'text-[#4A5A67]'}>
                      {stage.eyebrow}
                    </span>
                  </div>
                  <h3 className="font-serif text-[clamp(1.65rem,2.6vw,2.35rem)] text-[#081C2C] font-normal leading-[1.15] mt-2.5">
                    {stage.title}
                  </h3>
                  <p className="text-[15px] leading-[1.74] text-[#4A5A67] mt-3 max-w-[50ch]">
                    {stage.narrative}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {stage.organs.slice(0, 4).map((oid) => {
                      const o = ORGANS.find((x) => x.id === oid);
                      if (!o) return null;
                      return (
                        <span
                          key={oid}
                          className={`text-[11px] font-semibold tracking-wide ${
                            isSelected(oid) && active ? 'text-[#007F80] underline underline-offset-4' : 'text-[#4A5A67]/80'
                          }`}
                        >
                          {o.name}
                        </span>
                      );
                    })}
                    {stage.organs.length > 4 && (
                      <span className="text-[11px] font-semibold text-[#4A5A67]/70">
                        + {stage.organs.length - 4} more
                      </span>
                    )}
                  </div>
                </button>
              );
            })}

            <div className="pl-6 sm:pl-8 pt-2">
              <p className="text-[12px] text-[#4A5A67]/85 flex items-start gap-2 max-w-[52ch]">
                <Info className="w-3.5 h-3.5 text-[#007F80] mt-0.5 shrink-0" />
                <span>
                  Educational visual only — this interactive camera guide does not provide medical
                  diagnosis. Always consult a qualified physician for persistent symptoms.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
